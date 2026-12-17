import { IsOptional, IsString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateExpoRegistrationDto {
  @ApiProperty({ example: "VISITOR", description: "VISITOR or EXHIBITOR" })
  @IsString()
  type: string;

  @ApiProperty({ example: "AUTUMN_2027", description: "SPRING_2027 or AUTUMN_2027" })
  @IsString()
  edition: string;

  @ApiProperty({ example: "Elena Vance" })
  @IsString()
  fullName: string;

  @ApiProperty({ example: "elena@company.com" })
  @IsString()
  email: string;

  @ApiProperty({ example: "+46 8 555 0142" })
  @IsString()
  phone: string;

  @ApiProperty({ example: "Nordic Precision Components AB" })
  @IsString()
  companyName: string;

  @ApiProperty({ example: "Sweden" })
  @IsString()
  country: string;

  @ApiProperty({ example: "Precision Components" })
  @IsString()
  sector: string;

  @ApiPropertyOptional({ example: "18 m² Turnkey Shell", nullable: true })
  @IsOptional()
  @IsString()
  boothSize?: string | null;
}

export class ExpoNewsletterDto {
  @ApiProperty({ example: "buyer@example.com" })
  @IsString()
  email: string;

  @ApiPropertyOptional({ example: "BUYER", description: "BUYER, EXHIBITOR, or MEDIA" })
  @IsOptional()
  @IsString()
  role?: string;
}

export class CreateExpoInquiryDto {
  @ApiProperty({ example: "Alex Mercer" })
  @IsString()
  name: string;

  @ApiProperty({ example: "alex@company.com" })
  @IsString()
  email: string;

  @ApiProperty({ example: "Exhibitor stand availability" })
  @IsString()
  subject: string;

  @ApiProperty({ example: "I would like to book a corner island stand." })
  @IsString()
  message: string;
}
