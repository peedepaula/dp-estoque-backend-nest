import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service.js';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get("geral")
  analyticsGeralController(){
    return this.analyticsService.analyticsGeralService();
  }

  @Get("registros")
  analyticsRegistrosController(){
    return this.analyticsService.analyticsRegistrosService();
  }
}
