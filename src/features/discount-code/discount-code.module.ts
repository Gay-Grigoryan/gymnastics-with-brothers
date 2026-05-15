import { DiscountCodeService } from "@/features/discount-code/discount-code.service";
import { Module } from "@nestjs/common";

@Module({
  providers: [DiscountCodeService],
  exports: [DiscountCodeService]
})
export class DiscountCodeModule {}
