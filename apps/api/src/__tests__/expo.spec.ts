import { BadRequestException, UnauthorizedException } from "@nestjs/common";
import { ExpoController } from "../modules/expo/expo.controller";
import { ExpoService } from "../modules/expo/expo.service";

function mockRepo() {
  return {
    findOne: jest.fn(),
    create: jest.fn((value: unknown) => value),
    save: jest.fn((value: unknown) => Promise.resolve(value)),
    count: jest.fn(),
    find: jest.fn(),
  };
}

function makeService() {
  const registrations = mockRepo();
  const subscribers = mockRepo();
  const inquiries = mockRepo();
  const service = new ExpoService(
    registrations as any,
    subscribers as any,
    inquiries as any
  );
  return { service, registrations, subscribers, inquiries };
}

const validRegistration = {
  type: "visitor",
  edition: "autumn_2027",
  fullName: "  Elena Vance  ",
  email: "  E.Vance@Example.com ",
  phone: "+46 8 555 0142",
  companyName: "Nordic Precision AB",
  country: "Sweden",
  sector: "Precision Components",
  boothSize: "18 m²",
};

describe("ExpoService", () => {
  it("creates a visitor registration with normalized values", async () => {
    const { service, registrations } = makeService();
    registrations.findOne.mockResolvedValue(null);

    const result = await service.createRegistration(validRegistration);

    expect(registrations.findOne).toHaveBeenCalledWith({
      where: { email: "e.vance@example.com", edition: "AUTUMN_2027" },
    });
    expect(result).toMatchObject({
      type: "VISITOR",
      edition: "AUTUMN_2027",
      fullName: "Elena Vance",
      email: "e.vance@example.com",
      boothSize: null,
      status: "PENDING",
    });
  });

  it("rejects duplicate registration for the same email and edition", async () => {
    const { service, registrations } = makeService();
    registrations.findOne.mockResolvedValue({ id: "existing" });

    await expect(service.createRegistration(validRegistration)).rejects.toBeInstanceOf(
      BadRequestException
    );
    expect(registrations.save).not.toHaveBeenCalled();
  });

  it("requires booth size for exhibitors", async () => {
    const { service } = makeService();

    await expect(
      service.createRegistration({ ...validRegistration, type: "exhibitor", boothSize: "" })
    ).rejects.toThrow("Please select a preferred booth size for exhibitor booking.");
  });

  it("validates registration type, edition, email and required fields", async () => {
    const { service } = makeService();

    await expect(
      service.createRegistration({ ...validRegistration, type: "STAFF" })
    ).rejects.toThrow("Invalid registration type");
    await expect(
      service.createRegistration({ ...validRegistration, edition: "SUMMER_2026" })
    ).rejects.toThrow("Invalid edition");
    await expect(
      service.createRegistration({ ...validRegistration, fullName: "A" })
    ).rejects.toThrow("Please provide your full name.");
    await expect(
      service.createRegistration({ ...validRegistration, email: "not-an-email" })
    ).rejects.toThrow("Please provide a valid business email address.");
    await expect(
      service.createRegistration({ ...validRegistration, companyName: " " })
    ).rejects.toThrow("Phone, company name, country, and industry sector are all required.");
  });

  it("upserts newsletter subscribers and updates the role", async () => {
    const { service, subscribers } = makeService();
    subscribers.findOne.mockResolvedValue({
      id: "sub-1",
      email: "buyer@example.com",
      role: "BUYER",
      status: "UNSUBSCRIBED",
    });

    const result = await service.subscribe({ email: " Buyer@Example.com ", role: "media" });

    expect(result).toMatchObject({
      id: "sub-1",
      email: "buyer@example.com",
      role: "MEDIA",
      status: "ACTIVE",
    });
  });

  it("creates a new newsletter subscriber with BUYER default role", async () => {
    const { service, subscribers } = makeService();
    subscribers.findOne.mockResolvedValue(null);

    const result = await service.subscribe({ email: "new@example.com" });

    expect(result).toMatchObject({
      email: "new@example.com",
      role: "BUYER",
      status: "ACTIVE",
    });
  });

  it("rejects invalid newsletter email and role", async () => {
    const { service } = makeService();

    await expect(service.subscribe({ email: "bad" })).rejects.toThrow(
      "Please enter a valid business email address."
    );
    await expect(
      service.subscribe({ email: "ok@example.com", role: "ADMIN" })
    ).rejects.toThrow("Role must be BUYER, EXHIBITOR, or MEDIA.");
  });

  it("creates a trimmed inquiry and validates required fields", async () => {
    const { service, inquiries } = makeService();

    const result = await service.createInquiry({
      name: "  Alex Mercer ",
      email: " Alex@Example.com ",
      subject: "  Stand booking ",
      message: "  Hello there ",
    });

    expect(result).toEqual({
      name: "Alex Mercer",
      email: "alex@example.com",
      subject: "Stand booking",
      message: "Hello there",
    });

    expect(inquiries.save).toHaveBeenCalledWith({
      name: "Alex Mercer",
      email: "alex@example.com",
      subject: "Stand booking",
      message: "Hello there",
    });

    await expect(
      service.createInquiry({ name: "", email: "a@b.com", subject: "S", message: "M" })
    ).rejects.toThrow("Please provide your name.");
    await expect(
      service.createInquiry({ name: "A", email: "bad", subject: "S", message: "M" })
    ).rejects.toThrow("Please provide a valid email address.");
    await expect(
      service.createInquiry({ name: "A", email: "a@b.com", subject: "", message: "M" })
    ).rejects.toThrow("Please provide a subject.");
    await expect(
      service.createInquiry({ name: "A", email: "a@b.com", subject: "S", message: "" })
    ).rejects.toThrow("Please provide a message.");
  });

  it("returns admin stats and clamps the limit", async () => {
    const { service, registrations, subscribers } = makeService();
    registrations.count.mockResolvedValueOnce(7).mockResolvedValueOnce(3);
    subscribers.count.mockResolvedValue(11);
    registrations.find.mockResolvedValue([{ id: "r1" }]);

    const stats = await service.getAdminStats("999");

    expect(stats.counts).toEqual({
      totalVisitors: 7,
      totalExhibitors: 3,
      totalSubscribers: 11,
      totalRegistrations: 10,
    });
    expect(registrations.find).toHaveBeenCalledWith({
      order: { createdAt: "DESC" },
      take: 200,
    });
  });

  it("defaults admin stats limit to 20", async () => {
    const { service, registrations, subscribers } = makeService();
    registrations.count.mockResolvedValue(0);
    subscribers.count.mockResolvedValue(0);
    registrations.find.mockResolvedValue([]);

    await service.getAdminStats("not-a-number");

    expect(registrations.find).toHaveBeenCalledWith({
      order: { createdAt: "DESC" },
      take: 20,
    });
  });
});

describe("ExpoController admin secret", () => {
  const originalSecret = process.env.ADMIN_SECRET;
  const service = {
    createRegistration: jest.fn(),
    subscribe: jest.fn(),
    createInquiry: jest.fn(),
    getAdminStats: jest.fn().mockResolvedValue({ counts: {}, registrations: [] }),
  };
  const controller = new ExpoController(service as any);

  beforeEach(() => {
    process.env.ADMIN_SECRET = "super-secret-admin-key";
    service.getAdminStats.mockClear();
  });

  afterAll(() => {
    if (originalSecret === undefined) delete process.env.ADMIN_SECRET;
    else process.env.ADMIN_SECRET = originalSecret;
  });

  it("rejects missing or incorrect admin secret", async () => {
    await expect(controller.adminStats(undefined, "100")).rejects.toBeInstanceOf(
      UnauthorizedException
    );
    await expect(controller.adminStats("wrong", "100")).rejects.toBeInstanceOf(
      UnauthorizedException
    );
    expect(service.getAdminStats).not.toHaveBeenCalled();
  });

  it("rejects when ADMIN_SECRET is not configured", async () => {
    delete process.env.ADMIN_SECRET;
    await expect(controller.adminStats("super-secret-admin-key", "100")).rejects.toBeInstanceOf(
      UnauthorizedException
    );
  });

  it("accepts the configured admin secret", async () => {
    const result = await controller.adminStats("super-secret-admin-key", "100");
    expect(service.getAdminStats).toHaveBeenCalledWith("100");
    expect(result).toEqual({ counts: {}, registrations: [] });
  });
});

describe("ExpoController SUPER_ADMIN JWT", () => {
  const service = {
    createRegistration: jest.fn(),
    subscribe: jest.fn(),
    createInquiry: jest.fn(),
    getAdminStats: jest.fn().mockResolvedValue({ counts: {}, registrations: [] }),
  };

  afterEach(() => {
    service.getAdminStats.mockClear();
  });

  it("rejects a JWT without the SUPER_ADMIN role", async () => {
    const jwtService = {
      verify: jest.fn().mockReturnValue({ sub: "u1", roles: ["TENANT_ADMIN"] }),
    };
    const controller = new ExpoController(service as any, jwtService as any);
    await expect(
      controller.adminStats(undefined, "50", "Bearer some.token")
    ).rejects.toBeInstanceOf(UnauthorizedException);
    expect(service.getAdminStats).not.toHaveBeenCalled();
  });

  it("rejects when the JWT is expired or malformed", async () => {
    const jwtService = { verify: jest.fn().mockImplementation(() => { throw new Error("expired"); }) };
    const controller = new ExpoController(service as any, jwtService as any);
    await expect(
      controller.adminStats(undefined, "50", "Bearer bad.token")
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("accepts a valid SUPER_ADMIN JWT", async () => {
    const jwtService = {
      verify: jest.fn().mockReturnValue({ sub: "admin", roles: ["SUPER_ADMIN"] }),
    };
    const controller = new ExpoController(service as any, jwtService as any);
    const result = await controller.adminStats(undefined, "25", "Bearer abc.def.ghi");
    expect(jwtService.verify).toHaveBeenCalledWith("abc.def.ghi");
    expect(service.getAdminStats).toHaveBeenCalledWith("25");
    expect(result).toEqual({ counts: {}, registrations: [] });
  });

  it("still accepts the admin secret when both are provided", async () => {
    const jwtService = { verify: jest.fn() };
    const controller = new ExpoController(service as any, jwtService as any);
    process.env.ADMIN_SECRET = "super-secret-admin-key";
    try {
      await controller.adminStats("super-secret-admin-key", "10", "Bearer ignored");
    } finally {
      delete process.env.ADMIN_SECRET;
    }
    expect(jwtService.verify).not.toHaveBeenCalled();
    expect(service.getAdminStats).toHaveBeenCalledWith("10");
  });
});
