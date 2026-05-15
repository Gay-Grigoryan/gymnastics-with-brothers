import { Controller, Get, InternalServerErrorException } from "@nestjs/common";
import { ProgramService } from "@/features/program/program.service";

@Controller("programs")
export class ProgramController {
  constructor(private readonly programService: ProgramService) {}

  /**
   * Sitemap for default programs (courses) for testing purposes
   * As this is only for testing, code guidelines are relaxed (e.g., error handling, DTOs, etc.)
   */
  @Get("default/sitemap")
  async getCoursesSitemap() {
    try {
      return await this.programService.getDefaultProgramSitemap();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
      throw new InternalServerErrorException("Failed to generate sitemap");
    }
  }
}
