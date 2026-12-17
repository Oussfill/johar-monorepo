import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ExpoInquiry, ExpoRegistration } from "./expo.entity";
import { NewsletterSubscriber } from "../content/content.entity";
import { ExpoController } from "./expo.controller";
import { ExpoService } from "./expo.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([ExpoRegistration, NewsletterSubscriber, ExpoInquiry]),
  ],
  controllers: [ExpoController],
  providers: [ExpoService],
})
export class ExpoModule {}
