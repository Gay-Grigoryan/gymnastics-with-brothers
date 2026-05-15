import {
  DiscountCodeAlreadyExistsException,
  DiscountCodeDeleteFailedException,
  DiscountCodeForAdminAddFailedException,
  DiscountCodeForAdminGetFailedException,
  DiscountCodeNotFoundException,
  DiscountCodeUpdateFailedException,
  InvalidUsageLimitException,
  InvalidDatesException,
  InvalidDiscountConfigurationException
} from "@/features/discount-code-for-admin/exceptions/discount-code-for-admin.exception";
import {
  Body,
  Controller,
  NotAcceptableException,
  Post,
  UseGuards,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Put,
  Query,
  Delete,
  ConflictException
} from "@nestjs/common";
import { DiscountCode_APIInputDTO } from "@/routes/discount-code-for-admin/dtos/create-discount-code-for-admin.dto";
import { DiscountCodeForAdminService } from "@/features/discount-code-for-admin/discount-code-for-admin.service";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { AdminGuard } from "@/features/admin/guards/admin.guard";
import { UtilsService } from "@/utils/utils.service";
import { UpdateDiscountCode_APIInputDTO } from "@/routes/discount-code-for-admin/dtos/update-discount-code-for-admin.dto";
import { DiscountCodeForAdmin_APIQueryInputDTO } from "@/routes/discount-code-for-admin/dtos/discount-code-for-admin-query.dto";
import { DiscountCodesForAdmin_APIOutputDTO } from "@/routes/discount-code-for-admin/dtos/get-discount-codes-for-admin-output.dto";
import { DiscountCodeForAdmin_APIOutputDTO } from "@/routes/discount-code-for-admin/dtos/discount-code-for-admin-output.dto";

@UseGuards(JwtAuthGuard, AdminGuard)
@Controller("discount-codes-for-admin")
export class DiscountCodeForAdminController {
  constructor(
    private readonly discountCodeForAdminService: DiscountCodeForAdminService,
    private readonly utilsService: UtilsService
  ) {}

  @Post()
  async API_createDiscountCode(@Body() payload: DiscountCode_APIInputDTO) {
    try {
      const createdDiscountCode = await this.discountCodeForAdminService.createDiscountCode(payload);

      return await this.utilsService.parseAndValidate<DiscountCodeForAdmin_APIOutputDTO>(
        createdDiscountCode,
        DiscountCodeForAdmin_APIOutputDTO
      );
    } catch (ex: unknown) {
      if (ex instanceof DiscountCodeAlreadyExistsException) {
        throw new ConflictException({
          message: ex.message,
          code: ex.code
        });
      }

      if (ex instanceof InvalidDatesException) {
        throw new NotAcceptableException({
          message: ex.message,
          code: ex.code
        });
      }

      const failedException = new DiscountCodeForAdminAddFailedException();
      throw new InternalServerErrorException({
        message: failedException.message,
        code: failedException.code
      });
    }
  }

  @Get()
  async API_getAllDiscountCodes(@Query() query: DiscountCodeForAdmin_APIQueryInputDTO) {
    try {
      const {
        discountCodes,
        totalPages,
        page: currentPage,
        allCount: all,
        inactiveCount: inactive,
        activeCount: active
      } = await this.discountCodeForAdminService.getAllDiscountCodes(query);

      const validatedResult = await this.utilsService.parseAndValidate(
        {
          items: discountCodes,
          counts: {
            all,
            active,
            inactive
          }
        },
        DiscountCodesForAdmin_APIOutputDTO
      );

      return {
        ...validatedResult,
        totalPages,
        currentPage
      };
    } catch (ex) {
      const failedException = new DiscountCodeForAdminGetFailedException();
      throw new InternalServerErrorException({
        message: failedException.message,
        code: failedException.code
      });
    }
  }

  @Put(":id")
  async API_updateDiscountCode(@Param("id") id: string, @Body() payload: UpdateDiscountCode_APIInputDTO) {
    try {
      const updateDiscountCode = await this.discountCodeForAdminService.updateDiscountCode({ id, ...payload });

      return await this.utilsService.parseAndValidate<DiscountCodeForAdmin_APIOutputDTO>(
        updateDiscountCode,
        DiscountCodeForAdmin_APIOutputDTO
      );
    } catch (ex: unknown) {
      if (
        ex instanceof InvalidUsageLimitException ||
        ex instanceof InvalidDatesException ||
        ex instanceof InvalidDiscountConfigurationException
      ) {
        throw new NotAcceptableException({
          message: ex.message,
          code: ex.code
        });
      }

      if (ex instanceof DiscountCodeNotFoundException) {
        throw new NotFoundException({
          message: ex.message,
          code: ex.code
        });
      }

      if (ex instanceof DiscountCodeAlreadyExistsException) {
        throw new ConflictException({
          message: ex.message,
          code: ex.code
        });
      }

      const failedException = new DiscountCodeUpdateFailedException();
      throw new InternalServerErrorException({
        message: failedException.message,
        code: failedException.code
      });
    }
  }

  @Delete(":id")
  async API_deleteDiscountCode(@Param("id") id: string) {
    try {
      await this.discountCodeForAdminService.deleteDiscountCode(id);
      return { message: "Discount code deleted successfully." };
    } catch (ex: unknown) {
      if (ex instanceof DiscountCodeNotFoundException) {
        throw new NotFoundException({
          message: ex.message,
          code: ex.code
        });
      }

      const failedException = new DiscountCodeDeleteFailedException();
      throw new InternalServerErrorException({
        message: failedException.message,
        code: failedException.code
      });
    }
  }
}
