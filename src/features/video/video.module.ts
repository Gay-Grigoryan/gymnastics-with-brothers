import { VideoSessionService } from "@/features/video/video-session.service";
import { Module } from "@nestjs/common";

@Module({
  imports: [],
  providers: [VideoSessionService],
  exports: [VideoSessionService]
})
export class VideoModule {}
