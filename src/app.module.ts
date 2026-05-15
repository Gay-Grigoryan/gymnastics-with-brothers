import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "@/app.controller";
import { AppService } from "@/app.service";
import validateEnvVars from "@/utils/validate-env-vars";
import { UtilsModule } from "@/utils/utils.module";
import { AuthModule as Feature_AuthModule } from "@/features/auth/auth.module";
import { AuthModule as API_AuthModule } from "@/routes/auth/auth.module";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";
import { PaymentModule as API_PaymentModule } from "@/routes/payment/payment.module";
import { PaymentModule as Feature_PaymentModule } from "@/features/payment/payment.module";
import { ProgramModule as Feature_ProgramModule } from "@/features/program/program.module";
import { CustomerReview as API_CustomerReview } from "@/routes/customer-review/customer-review.module";
import { CustomerReview as Feature_CustomerReview } from "@/features/customer-review/customer-review.module";
import { ProgramModule as API_ProgramModule } from "@/routes/program/program.module";
import { DiscountCodeModule as Feature_DiscountCodeModule } from "@/features/discount-code/discount-code.module";
import { ClientModule as API_ClientModule } from "@/routes/client/client.module";
import { ClientForAdminModule as Feature_ClientForAdminModule } from "@/features/client-for-admin/client-for-admin.module";
import { ClientForAdminModule as API_ClientForAdminModule } from "@/routes/client-for-admin/client-for-admin.module";
import { VideoModule as Feature_VideoModule } from "@/features/video/video.module";
import { VideoModule as API_VideoModule } from "@/routes/video/video.module";
import { JobsModule } from "@/common/jobs/jobs.module";
import { ResendModule } from "@/features/resend/resend.module";
import { DiscountCodeForAdminModule as API_DiscountCodeForAdminModule } from "@/routes/discount-code-for-admin/discount-code-for-admin.module";
import { DiscountCodeForAdminModule as Feature_DiscountCodeForAdminModule } from "@/features/discount-code-for-admin/discount-code-for-admin.module";
import { CourseModule as API_CourseModule } from "@/routes/course/course.module";
import { CourseModule as Feature_CourseModule } from "@/features/course/course.module";
import { DayModule as Feature_DayModule } from "@/features/day/day.module";
import { DayModule as API_DayModule } from "@/routes/day/day.module";
import { ExerciseGroupModule as Feature_ExerciseGroupModule } from "@/features/group/exercise-group.module";
import { ExerciseGroupModule as API_ExerciseGroupModule } from "@/routes/group/exercise-group.module";
import { ExerciseModule as Feature_ExerciseModule } from "@/features/exercise/exercise.module";
import { ExerciseModule as API_ExerciseModule } from "@/routes/exercise/exercise.module";
import { PlanModule as API_PlanModule } from "@/routes/plan/plan.module";
import { PlanModule as Feature_PlanModule } from "@/features/plan/plan.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
      async validate(configRaw) {
        const config = configRaw as Record<string, unknown>;
        await validateEnvVars(config);

        return config;
      }
    }),
    // libs
    UtilsModule,
    // jobs
    JobsModule,
    // features
    Feature_AuthModule,
    Feature_ClientModule,
    Feature_PaymentModule,
    Feature_ProgramModule,
    Feature_CustomerReview,
    Feature_DiscountCodeModule,
    Feature_ClientForAdminModule,
    Feature_VideoModule,
    Feature_CourseModule,
    Feature_DayModule,
    Feature_ExerciseGroupModule,
    Feature_ExerciseModule,
    Feature_DiscountCodeForAdminModule,
    Feature_PlanModule,
    ResendModule,
    // routes
    API_AuthModule,
    API_PaymentModule,
    API_CustomerReview,
    API_ProgramModule,
    API_ClientModule,
    API_ClientForAdminModule,
    API_VideoModule,
    API_CourseModule,
    API_ExerciseGroupModule,
    API_ExerciseModule,
    API_DayModule,
    API_DiscountCodeForAdminModule,
    API_PlanModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
