import { DataSource } from "typeorm";
import * as bcrypt from "bcrypt";
import { config } from "dotenv";

config();

// Raw SQL keeps this script runnable via tsx (no decorator metadata needed).
const dataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL || "postgresql://johar:johar_secret@localhost:5432/johar_db",
  synchronize: false,
});

async function seed() {
  await dataSource.initialize();
  console.log("Seeding database...");

  const queryRunner = dataSource.createQueryRunner();
  await queryRunner.connect();

  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin@123!ChangeMe";
  if (process.env.NODE_ENV === "production" && adminPassword === "Admin@123!ChangeMe") {
    console.error("ERROR: Cannot seed with default password in production. Set SEED_ADMIN_PASSWORD.");
    await dataSource.destroy();
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await queryRunner.query(
    `INSERT INTO users (id, email, "passwordHash", "firstName", "lastName", "isActive", "isEmailVerified")
     VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (email) DO NOTHING`,
    ["a0000000-0000-0000-0000-000000000001", "admin@johar.io", passwordHash, "Admin", "User", true, true]
  );

  await queryRunner.query(
    `INSERT INTO users (id, email, "passwordHash", "firstName", "lastName", "isActive", "isEmailVerified")
     VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (email) DO NOTHING`,
    ["a0000000-0000-0000-0000-000000000002", "compliance@johar.io", passwordHash, "Compliance", "Officer", true, true]
  );

  await queryRunner.query(
    `INSERT INTO users (id, email, "passwordHash", "firstName", "lastName", "isActive", "isEmailVerified")
     VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (email) DO NOTHING`,
    ["a0000000-0000-0000-0000-000000000003", "lab@johar.io", passwordHash, "Lab", "Manager", true, true]
  );

  await queryRunner.query(
    `INSERT INTO organizations (id, name, "registrationNumber", country, status)
     VALUES ($1, $2, $3, $4, $5) ON CONFLICT ("registrationNumber") DO NOTHING`,
    ["b0000000-0000-0000-0000-000000000001", "JOHAR Platform", "JOHAR-001", "AE", "ACTIVE"]
  );

  await queryRunner.query(
    `INSERT INTO laboratories (id, name, "registrationNumber", country, status, accreditations)
     VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT ("registrationNumber") DO NOTHING`,
    ["c0000000-0000-0000-0000-000000000001", "Dubai Central Lab", "DCL-001", "AE", "ACTIVE", "{ISO17025,LBMA}"]
  );

  await queryRunner.query(
    `INSERT INTO laboratories (id, name, "registrationNumber", country, status, accreditations)
     VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT ("registrationNumber") DO NOTHING`,
    ["c0000000-0000-0000-0000-000000000002", "GIA Dubai", "GIA-DXB", "AE", "ACTIVE", "{GIA}"]
  );

  const permissions = [
    ["users:read", "users", "read"],
    ["users:write", "users", "write"],
    ["users:delete", "users", "delete"],
    ["organizations:read", "organizations", "read"],
    ["organizations:write", "organizations", "write"],
    ["organizations:delete", "organizations", "delete"],
    ["assets:read", "assets", "read"],
    ["assets:write", "assets", "write"],
    ["assets:delete", "assets", "delete"],
    ["assets:verify", "assets", "verify"],
    ["listings:read", "listings", "read"],
    ["listings:write", "listings", "write"],
    ["listings:delete", "listings", "delete"],
    ["offers:read", "offers", "read"],
    ["offers:write", "offers", "write"],
    ["transactions:read", "transactions", "read"],
    ["transactions:write", "transactions", "write"],
    ["invoices:read", "invoices", "read"],
    ["invoices:write", "invoices", "write"],
    ["payments:read", "payments", "read"],
    ["payments:write", "payments", "write"],
    ["kyc:read", "kyc", "read"],
    ["kyc:write", "kyc", "write"],
    ["kyc:approve", "kyc", "approve"],
    ["labs:read", "labs", "read"],
    ["labs:write", "labs", "write"],
    ["labs:approve", "labs", "approve"],
    ["compliance:read", "compliance", "read"],
    ["compliance:write", "compliance", "write"],
    ["compliance:approve", "compliance", "approve"],
    ["logistics:read", "logistics", "read"],
    ["logistics:write", "logistics", "write"],
    ["blockchain:read", "blockchain", "read"],
    ["blockchain:write", "blockchain", "write"],
    ["audit:read", "audit", "read"],
    ["notifications:read", "notifications", "read"],
    ["notifications:write", "notifications", "write"],
    ["settings:read", "settings", "read"],
    ["settings:write", "settings", "write"],
    ["reports:read", "reports", "read"],
    ["reports:write", "reports", "write"],
  ];

  for (const [name, resource, action] of permissions) {
    await queryRunner.query(
      `INSERT INTO permissions (name, resource, action) VALUES ($1, $2, $3) ON CONFLICT (name) DO NOTHING`,
      [name, resource, action]
    );
  }

  const roles = [
    ["SUPER_ADMIN", "Platform super administrator", true],
    ["PLATFORM_ADMIN", "Platform administrator", true],
    ["ORG_OWNER", "Organization owner", false],
    ["ORG_ADMIN", "Organization administrator", false],
    ["SELLER", "Seller on marketplace", false],
    ["BUYER", "Buyer on marketplace", false],
    ["LAB_MANAGER", "Laboratory manager", false],
    ["LAB_TECHNICIAN", "Laboratory technician", false],
    ["COMPLIANCE_OFFICER", "Compliance officer", false],
    ["FINANCE_MANAGER", "Finance manager", false],
    ["LOGISTICS_MANAGER", "Logistics manager", false],
    ["AUDITOR", "Audit viewer", false],
    ["WAREHOUSE_MANAGER", "Warehouse manager", false],
  ];

  for (const [name, description, isSystem] of roles) {
    await queryRunner.query(
      `INSERT INTO roles (name, description, "isSystem") VALUES ($1, $2, $3) ON CONFLICT (name) DO NOTHING`,
      [name, description, isSystem]
    );
  }

  const superAdminRole = await queryRunner.query(`SELECT id FROM roles WHERE name = 'SUPER_ADMIN'`);
  if (superAdminRole[0]) {
    await queryRunner.query(
      `INSERT INTO role_permissions ("roleId", "permissionId")
       SELECT $1::uuid, id FROM permissions
       ON CONFLICT ("roleId", "permissionId") DO NOTHING`,
      [superAdminRole[0].id]
    );

    await queryRunner.query(
      `INSERT INTO user_roles ("userId", "roleId", "organizationId")
       SELECT $1::uuid, $2::uuid, $3::uuid
       WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE "userId" = $1::uuid AND "roleId" = $2::uuid)`,
      ["a0000000-0000-0000-0000-000000000001", superAdminRole[0].id, "b0000000-0000-0000-0000-000000000001"]
    );
  }

  const complianceRoleId = await queryRunner.query(`SELECT id FROM roles WHERE name = 'COMPLIANCE_OFFICER'`);
  if (complianceRoleId[0]) {
    await queryRunner.query(
      `INSERT INTO user_roles ("userId", "roleId", "organizationId")
       SELECT $1::uuid, $2::uuid, $3::uuid
       WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE "userId" = $1::uuid AND "roleId" = $2::uuid)`,
      ["a0000000-0000-0000-0000-000000000002", complianceRoleId[0].id, "b0000000-0000-0000-0000-000000000001"]
    );
  }

  const labManagerRoleId = await queryRunner.query(`SELECT id FROM roles WHERE name = 'LAB_MANAGER'`);
  if (labManagerRoleId[0]) {
    await queryRunner.query(
      `INSERT INTO user_roles ("userId", "roleId", "organizationId")
       SELECT $1::uuid, $2::uuid, $3::uuid
       WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE "userId" = $1::uuid AND "roleId" = $2::uuid)`,
      ["a0000000-0000-0000-0000-000000000003", labManagerRoleId[0].id, "b0000000-0000-0000-0000-000000000001"]
    );
  }

  const sampleRegistrations = [
    {
      type: "VISITOR",
      edition: "AUTUMN_2027",
      fullName: "Elena Vance",
      email: "e.vance@nordicprecision.example",
      phone: "+46 8 555 0142",
      companyName: "Nordic Precision Components AB",
      country: "Sweden",
      sector: "Precision Components",
      boothSize: null,
      status: "CONFIRMED",
    },
    {
      type: "EXHIBITOR",
      edition: "AUTUMN_2027",
      fullName: "Marcus Thorne",
      email: "m.thorne@kinetixautomation.example",
      phone: "+49 30 555 0198",
      companyName: "Kinetix Robotics GmbH",
      country: "Germany",
      sector: "Industrial Automation",
      boothSize: "36 m² Corner Island",
      status: "CONFIRMED",
    },
    {
      type: "VISITOR",
      edition: "SPRING_2027",
      fullName: "Kenji Takahashi",
      email: "k.takahashi@pacificfreight.example",
      phone: "+81 3 5550 1833",
      companyName: "Pacific Freight Systems",
      country: "Japan",
      sector: "Supply Chain & Logistics",
      boothSize: null,
      status: "PENDING",
    },
    {
      type: "EXHIBITOR",
      edition: "SPRING_2027",
      fullName: "Clara Moreau",
      email: "c.moreau@veridianenergy.example",
      phone: "+33 1 55 50 42 10",
      companyName: "Veridian Microgrids SAS",
      country: "France",
      sector: "Clean Energy Systems",
      boothSize: "18 m² Turnkey Shell",
      status: "CONFIRMED",
    },
    {
      type: "VISITOR",
      edition: "AUTUMN_2027",
      fullName: "David Al-Mansoor",
      email: "d.almansoor@meridianholdings.example",
      phone: "+971 4 555 0175",
      companyName: "Meridian Industrial Procurement",
      country: "United Arab Emirates",
      sector: "Smart Manufacturing",
      boothSize: null,
      status: "PENDING",
    },
  ];

  for (const reg of sampleRegistrations) {
    await queryRunner.query(
      `INSERT INTO expo_registrations
         (type, edition, "fullName", email, phone, "companyName", country, sector, "boothSize", status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (email, edition) DO UPDATE SET
         type = EXCLUDED.type,
         "fullName" = EXCLUDED."fullName",
         phone = EXCLUDED.phone,
         "companyName" = EXCLUDED."companyName",
         country = EXCLUDED.country,
         sector = EXCLUDED.sector,
         "boothSize" = EXCLUDED."boothSize",
         status = EXCLUDED.status`,
      [
        reg.type,
        reg.edition,
        reg.fullName,
        reg.email,
        reg.phone,
        reg.companyName,
        reg.country,
        reg.sector,
        reg.boothSize,
        reg.status,
      ]
    );
  }

  const sampleSubscribers = [
    { email: "procurement@nordicprecision.example", role: "BUYER" },
    { email: "events@kinetixautomation.example", role: "EXHIBITOR" },
    { email: "editorial@industrychronicle.example", role: "MEDIA" },
  ];

  for (const sub of sampleSubscribers) {
    await queryRunner.query(
      `INSERT INTO newsletter_subscribers (email, role, status)
       VALUES ($1, $2, 'ACTIVE')
       ON CONFLICT (email) DO UPDATE SET
         role = EXCLUDED.role,
         status = 'ACTIVE',
         "updatedAt" = NOW()`,
      [sub.email, sub.role]
    );
  }

  await queryRunner.query(
    `INSERT INTO expo_inquiries (name, email, subject, message)
     SELECT $1::varchar, $2::varchar, $3::varchar, $4::text
     WHERE NOT EXISTS (
       SELECT 1 FROM expo_inquiries WHERE email = $2::varchar AND subject = $3::varchar
     )`,
    [
      "Alex Mercer",
      "alex@meridianholdings.example",
      "Exhibitor stand availability",
      "I would like to book a corner island stand for Autumn 2027.",
    ]
  );

  console.log("Seed complete (including 5 expo registrations, 3 subscribers, 1 inquiry)");
  await dataSource.destroy();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
