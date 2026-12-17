import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ExpoInquiry, ExpoRegistration } from "./expo.entity";
import { NewsletterSubscriber } from "../content/content.entity";
import {
  CreateExpoInquiryDto,
  CreateExpoRegistrationDto,
  ExpoNewsletterDto,
} from "./dto/expo.dto";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGISTRATION_TYPES = ["VISITOR", "EXHIBITOR"];
const EDITIONS = ["SPRING_2027", "AUTUMN_2027"];
const SUBSCRIBER_ROLES = ["BUYER", "EXHIBITOR", "MEDIA"];

export interface ExpoAdminStats {
  counts: {
    totalVisitors: number;
    totalExhibitors: number;
    totalSubscribers: number;
    totalRegistrations: number;
  };
  registrations: ExpoRegistration[];
}

@Injectable()
export class ExpoService {
  constructor(
    @InjectRepository(ExpoRegistration)
    private readonly registrations: Repository<ExpoRegistration>,
    @InjectRepository(NewsletterSubscriber)
    private readonly subscribers: Repository<NewsletterSubscriber>,
    @InjectRepository(ExpoInquiry)
    private readonly inquiries: Repository<ExpoInquiry>
  ) {}

  async createRegistration(dto: CreateExpoRegistrationDto): Promise<ExpoRegistration> {
    const type = dto.type?.trim().toUpperCase() ?? "";
    const edition = dto.edition?.trim().toUpperCase() ?? "";
    const fullName = dto.fullName?.trim() ?? "";
    const email = dto.email?.trim().toLowerCase() ?? "";
    const phone = dto.phone?.trim() ?? "";
    const companyName = dto.companyName?.trim() ?? "";
    const country = dto.country?.trim() ?? "";
    const sector = dto.sector?.trim() ?? "";
    const boothSize = dto.boothSize?.trim() || null;

    if (!REGISTRATION_TYPES.includes(type)) {
      throw new BadRequestException("Invalid registration type. Must be VISITOR or EXHIBITOR.");
    }

    if (!EDITIONS.includes(edition)) {
      throw new BadRequestException("Invalid edition. Must be SPRING_2027 or AUTUMN_2027.");
    }

    if (!fullName || fullName.length < 2) {
      throw new BadRequestException("Please provide your full name.");
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      throw new BadRequestException("Please provide a valid business email address.");
    }

    if (!phone || !companyName || !country || !sector) {
      throw new BadRequestException(
        "Phone, company name, country, and industry sector are all required."
      );
    }

    if (type === "EXHIBITOR" && !boothSize) {
      throw new BadRequestException(
        "Please select a preferred booth size for exhibitor booking."
      );
    }

    const existing = await this.registrations.findOne({ where: { email, edition } });
    if (existing) {
      throw new BadRequestException(
        "This email address is already registered for the selected 2027 edition."
      );
    }

    const registration = this.registrations.create({
      type,
      edition,
      fullName,
      email,
      phone,
      companyName,
      country,
      sector,
      boothSize: type === "EXHIBITOR" ? boothSize : null,
      status: "PENDING",
    });

    try {
      return await this.registrations.save(registration);
    } catch (error) {
      if ((error as { code?: string }).code === "23505") {
        throw new BadRequestException(
          "This email address is already registered for the selected 2027 edition."
        );
      }
      throw error;
    }
  }

  async subscribe(dto: ExpoNewsletterDto): Promise<NewsletterSubscriber> {
    const email = dto.email?.trim().toLowerCase() ?? "";
    const role = dto.role?.trim().toUpperCase() || "BUYER";

    if (!email || !EMAIL_REGEX.test(email)) {
      throw new BadRequestException("Please enter a valid business email address.");
    }

    if (!SUBSCRIBER_ROLES.includes(role)) {
      throw new BadRequestException("Role must be BUYER, EXHIBITOR, or MEDIA.");
    }

    const existing = await this.subscribers.findOne({ where: { email } });
    if (existing) {
      existing.role = role;
      existing.status = "ACTIVE";
      return this.subscribers.save(existing);
    }

    try {
      return await this.subscribers.save(
        this.subscribers.create({ email, role, status: "ACTIVE" })
      );
    } catch (error) {
      if ((error as { code?: string }).code === "23505") {
        const concurrent = await this.subscribers.findOne({ where: { email } });
        if (concurrent) {
          concurrent.role = role;
          concurrent.status = "ACTIVE";
          return this.subscribers.save(concurrent);
        }
      }
      throw error;
    }
  }

  async createInquiry(dto: CreateExpoInquiryDto): Promise<ExpoInquiry> {
    const name = dto.name?.trim() ?? "";
    const email = dto.email?.trim().toLowerCase() ?? "";
    const subject = dto.subject?.trim() ?? "";
    const message = dto.message?.trim() ?? "";

    if (!name) {
      throw new BadRequestException("Please provide your name.");
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      throw new BadRequestException("Please provide a valid email address.");
    }

    if (!subject) {
      throw new BadRequestException("Please provide a subject.");
    }

    if (!message) {
      throw new BadRequestException("Please provide a message.");
    }

    return this.inquiries.save(this.inquiries.create({ name, email, subject, message }));
  }

  async getAdminStats(limitParam?: string): Promise<ExpoAdminStats> {
    const parsed = Number(limitParam);
    const takeCount =
      limitParam && !Number.isNaN(parsed) ? Math.min(Math.max(Math.trunc(parsed), 1), 200) : 20;

    const [totalVisitors, totalExhibitors, totalSubscribers, registrations] = await Promise.all([
      this.registrations.count({ where: { type: "VISITOR" } }),
      this.registrations.count({ where: { type: "EXHIBITOR" } }),
      this.subscribers.count(),
      this.registrations.find({
        order: { createdAt: "DESC" },
        take: takeCount,
      }),
    ]);

    return {
      counts: {
        totalVisitors,
        totalExhibitors,
        totalSubscribers,
        totalRegistrations: totalVisitors + totalExhibitors,
      },
      registrations,
    };
  }
}
