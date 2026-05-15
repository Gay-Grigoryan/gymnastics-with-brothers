import { Module } from "@nestjs/common";
import { DiscountCodeForAdminService } from "@/features/discount-code-for-admin/discount-code-for-admin.service";
import { DiscountCodeService } from "@/features/discount-code/discount-code.service";

@Module({
  providers: [DiscountCodeForAdminService, DiscountCodeService],
  exports: [DiscountCodeForAdminService]
})
export class DiscountCodeForAdminModule {}
