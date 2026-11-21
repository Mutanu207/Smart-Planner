
import {
  Body,
  Controller,
  Post,
  Req,
  UnauthorizedException,
} from '@nestjs/common';

import type { Request } from 'express';
import { EnergyService } from './energy.service.js';

// Describe the user information attached by AuthMiddleware
type AuthenticatedRequest = Request & {
  user?: {
    sub: number;
    email: string;
  };
};

@Controller('energy')
export class EnergyController {
  constructor(
    private readonly energyService: EnergyService,
  ) {}

  @Post('profile')
  async userEnergy(
    @Req() req: AuthenticatedRequest,
    @Body() energyProfile: string,
  ) {
    // Extract the user ID from the decoded JWT payload
    const userId = req.user?.sub;

    // Make sure the authenticated request contains a user ID
    if (userId === undefined) {
      throw new UnauthorizedException('User information not found');
    }
    console.log(energyProfile)

    await this.energyService.userEnergyProfile(
      userId,
      energyProfile,
    );

    return {
      message: 'User Energy Profile saved successfully. Proceed to dashboard.',
    };
  }
}
