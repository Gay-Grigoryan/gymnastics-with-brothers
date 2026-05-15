import { webcrypto } from "crypto"; // Ensure global crypto is defined before anything else
if (!globalThis.crypto) {
  globalThis.crypto = webcrypto as any;
}

import { NestFactory } from "@nestjs/core";
import { AppModule } from "@/app.module";
import { GlobalExceptionFilter } from "src/utils/filters/global-exception.filter";
import { ResponseFormInterceptor } from "src/utils/interceptors/response-form.interceptor";
import { HttpStatus, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as cookieParser from "cookie-parser";
import * as useragent from "express-useragent";
import helmet from "helmet";
import { NestExpressApplication } from "@nestjs/platform-express";
import { join, resolve } from "path";
import { json, raw, urlencoded } from "express";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors({
    origin: [
      "https://gymnasticswithbrothers.com",
      "https://staging.gymnasticswithbrothers.com",
      "https://staging-admin.gymnasticswithbrothers.com",
      "https://admin.gymnasticswithbrothers.com",
      "http://localhost:3000"
    ],
    credentials: true
  });
  app.use(cookieParser());
  app.use(useragent.express());
  app.use(helmet());

  // Serve static files
  app.useStaticAssets(join(resolve(), "public", "protected_files"));

  // Apply global exception filters
  app.useGlobalFilters(new GlobalExceptionFilter());

  // Apply global interceptors
  app.useGlobalInterceptors(new ResponseFormInterceptor());

  // Apply global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE,
      whitelist: true,
      validateCustomDecorators: true
    })
  );

  // Use JSON globally, but raw only for Stripe webhooks
  app.use("/payments/stripe/checkout-sessions/webhook", raw({ type: "application/json" }));

  app.use(json());
  app.use(urlencoded({ extended: true }));

  const configService = app.get(ConfigService);
  const PORT = configService.get<string>("PORT");

  await app.listen(PORT ?? 3000);
}

bootstrap()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Server started");
  })
  .catch(() => {});
