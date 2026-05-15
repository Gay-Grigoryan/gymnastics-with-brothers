import { ClientForAdminService } from "@/features/client-for-admin/client-for-admin.service";
import { UtilsService } from "@/utils/utils.service";
import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  UseGuards
} from "@nestjs/common";
import {
  ClientStatusUpdateFailedException,
  ClientNotFoundException,
  ClientsForAdminGetFailedException,
  ManualPlanGrantFailedException
} from "@/features/client-for-admin/exceptions";
import { PlanNotFoundException } from "@/features/plan/exceptions/plan.exception";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { AdminGuard } from "@/features/admin/guards/admin.guard";
import { ClientForAdmin_APIQueryInputDTO } from "@/routes/client-for-admin/dtos/client-for-admin-query.dto";
import { UpdateClientStatus_APIInputDTO } from "@/routes/client-for-admin/dtos/update-client-status.dto";
import { ClientsForAdmin_APIOutputDTO } from "@/routes/client-for-admin/dtos/get-clients-for-admin.dto";
import { GrantManualPlan_APIInputDTO } from "@/routes/client-for-admin/dtos/grant-manual-plan.dto";

@Controller("clients-for-admin")
export class ClientForAdminController {
  constructor(
    private readonly clientForAdminService: ClientForAdminService,
    private readonly utilsService: UtilsService
  ) {}

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get("search")
  async API_searchClients(@Query("q") q: string) {
    try {
      const items = await this.clientForAdminService.searchClients(q ?? "");
      return { items };
    } catch {
      const failureException = new ClientsForAdminGetFailedException();
      throw new InternalServerErrorException({
        code: failureException.code,
        message: failureException.message
      });
    }
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get()
  async API_getClients(@Query() query: ClientForAdmin_APIQueryInputDTO) {
    try {
      const {
        clients,
        allCount: all,
        activeCount: active,
        inactiveCount: inactive,
        manualCount: manual
      } = await this.clientForAdminService.getClients(query);

      const result = {
        items: clients,
        counts: { all, active, inactive, manual }
      };

      return this.utilsService.parseAndValidate(result, ClientsForAdmin_APIOutputDTO);
    } catch {
      const failureException = new ClientsForAdminGetFailedException();

      throw new InternalServerErrorException({
        code: failureException.code,
        message: failureException.message
      });
    }
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post(":id/manual-plan")
  async API_grantManualPlan(@Param("id") id: string, @Body() body: GrantManualPlan_APIInputDTO) {
    try {
      await this.clientForAdminService.grantManualPlan({ clientId: id, ...body });

      return { message: "Plan access granted successfully" };
    } catch (ex: unknown) {
      if (ex instanceof ClientNotFoundException) {
        throw new NotFoundException({
          message: ex.message,
          code: ex.code
        });
      }

      if (ex instanceof PlanNotFoundException) {
        throw new NotFoundException({
          message: ex.message,
          code: ex.code
        });
      }

      const failedException = new ManualPlanGrantFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Patch(":id/status")
  async API_updateClientStatus(@Param("id") id: string, @Body() { status }: UpdateClientStatus_APIInputDTO) {
    try {
      await this.clientForAdminService.updateClientStatus({ id, status });

      return {
        message: "Client status updated successfully"
      };
    } catch (ex: unknown) {
      if (ex instanceof ClientNotFoundException) {
        throw new NotFoundException({
          message: ex.message,
          code: ex.code
        });
      }

      const failedException = new ClientStatusUpdateFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }
}
