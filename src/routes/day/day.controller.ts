import { User } from "@/common/decorators/user.decorator";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientGuard } from "@/features/client/guards/client.guard";
import { DayService } from "@/features/day/day.service";
import { FailedToGetDaysException } from "@/features/day/exceptions/day.exception";
import { Day_APIOutputDto } from "@/routes/day/dtos/day-output.dto";
import { UtilsService } from "@/utils/utils.service";
import { Controller, Get, InternalServerErrorException, Query, UseGuards } from "@nestjs/common";
import { Day_APIQueryInputDTO } from "@/routes/day/dtos/day-query.dto";
import { PaidClientGuard } from "@/features/client/guards/paid-client.guard";
import { AuthUser } from "@/common/types/auth.types";

@Controller("days")
export class DayController {
  constructor(
    private readonly dayService: DayService,
    private readonly utilsService: UtilsService
  ) {}

  @UseGuards(JwtAuthGuard, ClientGuard, PaidClientGuard)
  @Get()
  async API_getDaysByWeekId(@Query() { weekId }: Day_APIQueryInputDTO, @User() user: AuthUser) {
    try {
      const daysFromDB = await this.dayService.getDaysByWeekId(weekId, user.id);

      const validated = await Promise.all(
        daysFromDB.map(day => this.utilsService.parseAndValidate<Day_APIOutputDto>(day, Day_APIOutputDto))
      );

      return { items: validated };
    } catch {
      const failedException = new FailedToGetDaysException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }
}
