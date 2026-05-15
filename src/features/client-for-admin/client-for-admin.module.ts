import { Module } from "@nestjs/common";
import { DBModule } from "@/db/db.module";
import { ClientForAdminService } from "@/features/client-for-admin/client-for-admin.service";

@Module({
  imports: [DBModule],
  providers: [ClientForAdminService],
  exports: [ClientForAdminService]
})
export class ClientForAdminModule {}
