import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";

@Entity("expo_registrations")
@Unique("uq_expo_registrations_email_edition", ["email", "edition"])
@Index("idx_expo_registrations_type_edition", ["type", "edition"])
@Index("idx_expo_registrations_created_at", ["createdAt"])
export class ExpoRegistration {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  type: string;

  @Column()
  edition: string;

  @Column()
  fullName: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  companyName: string;

  @Column()
  country: string;

  @Column()
  sector: string;

  @Column({ type: "varchar", nullable: true })
  boothSize: string | null;

  @Column({ default: "PENDING" })
  status: string;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity("expo_inquiries")
@Index("idx_expo_inquiries_created_at", ["createdAt"])
export class ExpoInquiry {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  subject: string;

  @Column("text")
  message: string;

  @CreateDateColumn()
  createdAt: Date;
}
