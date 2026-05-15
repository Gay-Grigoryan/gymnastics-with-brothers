import { Module } from "@nestjs/common";
import { DiscountCodeForAdminModule as Feature_DiscountCodeForAdminModule } from "@/features/discount-code-for-admin/discount-code-for-admin.module";
import { DiscountCodeForAdminController } from "@/routes/discount-code-for-admin/discount-code-for-admin.controller";
import { DiscountCodeModule } from "@/features/discount-code/discount-code.module";

@Module({
  imports: [Feature_DiscountCodeForAdminModule, DiscountCodeModule],
  controllers: [DiscountCodeForAdminController]
})
export class DiscountCodeForAdminModule {}
