import * as crypto from "crypto";
import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Optional,
  Post,
  Query,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { Public } from "../../common/decorators/public.decorator";
import { ExpoService } from "./expo.service";
import {
  CreateExpoInquiryDto,
  CreateExpoRegistrationDto,
  ExpoNewsletterDto,
} from "./dto/expo.dto";

@ApiTags("Expo")
@Public()
@Controller("expo")
export class ExpoController {
  constructor(
    private readonly expoService: ExpoService,
    @Optional() private readonly jwtService?: JwtService
  ) {}

  @Post("registrations")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Register a visitor or exhibitor for JOHAR Expo 2027" })
  async createRegistration(@Body() dto: CreateExpoRegistrationDto) {
    return this.expoService.createRegistration(dto);
  }

  @Post("newsletter")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Subscribe to the expo newsletter dispatch list" })
  async subscribe(@Body() dto: ExpoNewsletterDto) {
    return this.expoService.subscribe(dto);
  }

  @Post("inquiries")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Submit an expo inquiry" })
  async createInquiry(@Body() dto: CreateExpoInquiryDto) {
    return this.expoService.createInquiry(dto);
  }

  @Get("admin/stats")
  @ApiOperation({
    summary:
      "Expo registration KPIs and latest registrations (admin secret or SUPER_ADMIN JWT)",
  })
  async adminStats(
    @Headers("x-admin-secret") providedSecret?: string,
    @Query("limit") limit?: string,
    @Headers("authorization") authorization?: string
  ) {
    this.assertAdminAccess(providedSecret, authorization);
    return this.expoService.getAdminStats(limit);
  }

  private assertAdminAccess(
    providedSecret?: string,
    authorization?: string
  ): void {
    if (providedSecret) {
      this.assertAdminSecret(providedSecret);
      return;
    }
    if (authorization?.startsWith("Bearer ") && this.jwtService) {
      try {
        const payload = this.jwtService.verify<{
          sub: string;
          roles?: string[];
        }>(authorization.slice(7));
        if (payload?.sub && payload.roles?.includes("SUPER_ADMIN")) return;
      } catch {
        // Fall through to the shared rejection below.
      }
    }
    throw new UnauthorizedException("Invalid or missing admin credentials.");
  }

  private assertAdminSecret(providedSecret?: string): void {
    const configuredSecret = process.env.ADMIN_SECRET;
    if (!configuredSecret || !providedSecret) {
      throw new UnauthorizedException("Invalid or missing admin credentials.");
    }

    const provided = Buffer.from(providedSecret);
    const expected = Buffer.from(configuredSecret);
    if (provided.length !== expected.length || !crypto.timingSafeEqual(provided, expected)) {
      throw new UnauthorizedException("Invalid or missing admin credentials.");
    }
  }
}
