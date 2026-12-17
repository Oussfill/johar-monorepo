import { MigrationInterface, QueryRunner } from "typeorm";

export class ExpoModule1694900001000 implements MigrationInterface {
  name = "ExpoModule1694900001000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR UNIQUE NOT NULL,
        role VARCHAR NOT NULL DEFAULT 'BUYER',
        source VARCHAR,
        status VARCHAR NOT NULL DEFAULT 'ACTIVE',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );

      ALTER TABLE newsletter_subscribers
        ADD COLUMN IF NOT EXISTS role VARCHAR NOT NULL DEFAULT 'BUYER';
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS expo_registrations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        type VARCHAR NOT NULL,
        edition VARCHAR NOT NULL,
        "fullName" VARCHAR NOT NULL,
        email VARCHAR NOT NULL,
        phone VARCHAR NOT NULL,
        "companyName" VARCHAR NOT NULL,
        country VARCHAR NOT NULL,
        sector VARCHAR NOT NULL,
        "boothSize" VARCHAR,
        status VARCHAR NOT NULL DEFAULT 'PENDING',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        CONSTRAINT uq_expo_registrations_email_edition UNIQUE (email, edition)
      );

      CREATE INDEX IF NOT EXISTS idx_expo_registrations_type_edition
        ON expo_registrations(type, edition);
      CREATE INDEX IF NOT EXISTS idx_expo_registrations_created_at
        ON expo_registrations("createdAt");
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS expo_inquiries (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR NOT NULL,
        email VARCHAR NOT NULL,
        subject VARCHAR NOT NULL,
        message TEXT NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_expo_inquiries_created_at
        ON expo_inquiries("createdAt");
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS expo_inquiries`);
    await queryRunner.query(`DROP TABLE IF EXISTS expo_registrations`);
  }
}
