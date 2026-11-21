import {
  BadRequestException,
  Injectable
} from '@nestjs/common';
import {EnergyModel} from "./energy.model.js"
@Injectable()
export class EnergyService {
  constructor(
    private readonly energyModel: EnergyModel,
  ) {}

  async userEnergyProfile(user_id:number, energyProfile: string): Promise<void> {
    if (!energyProfile
    ) {
      throw new BadRequestException(
        'Please fill in your energy profile',
      );
    }
    await this.energyModel.saveUserEnergyProfile(user_id, energyProfile);
   }}