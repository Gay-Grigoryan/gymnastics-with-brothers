import { PaymentOverview_APIOutputDTO } from "@/routes/payment/dtos/payment-output.dto";
import { PlanOverview_APIOutputDTO } from "@/routes/plan/dtos/plan-output.dto";
import { DATE_FORMAT } from "@/utils/date";
import { Transform, Type } from "class-transformer";
import { IsDateString, IsNotEmpty, ValidateNested } from "class-validator";
import { format } from "date-fns/format";

export class ClientPlan_APIOutputDTO extends PlanOverview_APIOutputDTO {
  @IsDateString()
  @IsNotEmpty()
  @Transform(({ value }) => format(new Date(value), DATE_FORMAT))
  purchaseDate: string;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => PaymentOverview_APIOutputDTO)
  payment: PaymentOverview_APIOutputDTO;
}
