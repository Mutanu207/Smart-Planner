import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';

import { EnergyController } from './energy.controller.js';
import { EnergyService } from './energy.service.js';
import { EnergyModel } from './energy.model.js';
import { AuthMiddleware } from '../auth/auth.middleware.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [EnergyController],
  providers: [EnergyService, EnergyModel],
})
export class EnergyModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .forRoutes({
        path: 'energy/profile',
        method: RequestMethod.POST,
      });
  }
}