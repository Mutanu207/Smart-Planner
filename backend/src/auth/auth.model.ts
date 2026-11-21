
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

export interface UserRecord {
  email: string;
  name: string;
  password: string | null;
  id:number;
  onboardingCompleted:boolean;
}

 export interface FetchUserById {
  id: number;
  email: string;
  onboardingCompleted:boolean;
}
export interface ExistingGoogleUser {
  id:number;

}
export interface UpdatedUser{
  id:number;
}
export interface NewGoogleUser {
  id:number;
}
@Injectable()
export class AuthModel {
  constructor(
    private readonly databaseService: DatabaseService,
  ) {}

  async findUserByEmail(
    email: string,
  ): Promise<UserRecord | undefined> {
    const result = await this.databaseService.query(
        `SELECT
       users.id,
       users.email,
       users.name,
       users.password,
       EXISTS (
         SELECT 1
         FROM energy_profile
         WHERE energy_profile.user_id = users.id
       ) AS "onboardingCompleted"
     FROM users
     WHERE users.email = $1
     LIMIT 1`,
      [email],
    );

    return result.rows[0] as UserRecord | undefined;
  }
    
  async createUser(
    email: string,
    hashedPassword: string,
    name: string,
  ): Promise <void> {
    await this.databaseService.query(
      `INSERT INTO users (email, password, name)
       VALUES ($1, $2, $3)`,
      [email, hashedPassword, name],
    );}

 async fetchUserById(id: number): Promise<FetchUserById | undefined> {
    const result = await this.databaseService.query(
      `SELECT
       users.id,
       users.email,
       users.name,
       EXISTS (
         SELECT 1
         FROM energy_profile
         WHERE energy_profile.user_id = users.id
       ) AS "onboardingCompleted"
     FROM users
     WHERE users.id = $1
     LIMIT 1`,
      [id],
    );

    return result.rows[0] as FetchUserById | undefined;}

async findUserByGoogleId(google_id:string):Promise <ExistingGoogleUser | undefined >{

    const result= await this.databaseService.query(
      `SELECT id
       FROM users
       WHERE google_id = $1
       LIMIT 1`,
      [google_id],
    );
    return result.rows[0] as ExistingGoogleUser | undefined
}

async updateLocalUser(
  google_id: string,
  email: string,
  username: string,
): Promise<UpdatedUser | undefined> {
  
    const result = await this.databaseService.query(
      `UPDATE users
       SET google_id = $1,
           name = $2
       WHERE email = $3
       RETURNING id`,
      [google_id, username, email],
    );

    return result.rows[0] as UpdatedUser | undefined;}

 async createGoogleUser(
     google_id: string,
      email: string,
     username: string,
 ) : Promise < NewGoogleUser | undefined >{
    const result = await this.databaseService.query(
      ` INSERT INTO users(google_id,email,name)
      VALUES($1,$2,$3)
      RETURNING id`,
      [google_id,email,username]
    )
    return result.rows[0] as NewGoogleUser | undefined
  }
}