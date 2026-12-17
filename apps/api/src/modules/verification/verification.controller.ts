import { Controller, Get, Param } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { AssetsService } from "../assets/assets.service";
import { Public } from "../../common/decorators/public.decorator";

@ApiTags("Verification")
@Controller("verification")
export class VerificationController {
  constructor(private assetsService: AssetsService) {}

  @Public()
  @Get(":token")
  @ApiOperation({ summary: "Verify asset by token" })
  async verify(@Param("token") token: string) {
    return this.assetsService.verifyPassport(token);
  }
}
