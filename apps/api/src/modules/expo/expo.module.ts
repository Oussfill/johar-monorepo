import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { JwtModule } from "@nestjs/jwt";
import { ExpoInquiry, ExpoRegistration } from "./expo.entity";
import { NewsletterSubscriber } from "../content/content.entity";
import { ExpoController } from "./expo.controller";
import { ExpoService } from "./expo.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([ExpoRegistration, NewsletterSubscriber, ExpoInquiry]),
    JwtModule.register({ secret: process.env.JWT_SECRET ?? "expo-jwt-fallback" }),
  ],
  controllers: [ExpoController],
  providers: [ExpoService],
})
export class ExpoModule {}
