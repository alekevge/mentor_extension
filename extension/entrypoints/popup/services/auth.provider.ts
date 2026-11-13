import { Injectable } from '@angular/core';
import PocketBase, { RecordAuthResponse, RecordModel } from 'pocketbase';
import { Auth, NewUser, User } from './auth.interface';

@Injectable({ providedIn: 'root' })
export class PocketBaseService {
  private pb = new PocketBase('http://127.0.0.1:8090');

  user = null

  async login({login, password}: Auth): Promise<RecordAuthResponse<RecordModel>> {
    return this.pb.collection('users').authWithPassword(login, password);
  }

  async getUsers() {
    return this.pb.collection('users').getFullList();
  }

  async createUser(user: NewUser){

    return this.pb.collection('users').create({ ...user, passwordConfirm: user.password});
  }
}