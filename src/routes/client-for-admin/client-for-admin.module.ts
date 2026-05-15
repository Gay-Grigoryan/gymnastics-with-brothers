import { Module } from "@nestjs/common";
import { ClientForAdminService } from "@/features/client-for-admin/client-for-admin.service";
import { ClientForAdminController } from "@/routes/client-for-admin/client-for-admin.controller";

@Module({
  controllers: [ClientForAdminController],
  providers: [ClientForAdminService]
})
export class ClientForAdminModule {}
