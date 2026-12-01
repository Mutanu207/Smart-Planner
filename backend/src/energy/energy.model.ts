import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
@Injectable()
export class EnergyModel {
  constructor(
    private readonly databaseService: DatabaseService,
  ) {}
   async saveUserEnergyProfile(
    id:number,
    profile:string
  ): Promise <void> {
    await this.databaseService.query(
      `INSERT INTO energy_profile (user_id, user_text)
       VALUES ($1,$2)`,
      [id,profile],
    );}

}