import { Module } from "@nestjs/common";
import { VideoController } from "@/routes/video/video.controller";
import { VideoModule as Feature_VideoModule } from "@/features/video/video.module";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";

@Module({
  imports: [Feature_VideoModule, Feature_ClientModule],
  controllers: [VideoController]
})
export class VideoModule {}
