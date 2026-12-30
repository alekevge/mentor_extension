import { Injectable } from '@angular/core';
import PocketBase, { RecordAuthResponse, RecordModel } from 'pocketbase';
import { Auth, NewUser, StudentGroup, User } from './auth.interface';
import { POCKET_BASE_URL } from '../../../general/consts';


@Injectable({ providedIn: 'root' })
export class PocketBaseService {
   pb = new PocketBase(POCKET_BASE_URL);

  user = null

  get client(): PocketBase {
    return this.pb;
  }

  async login({username, password}: Auth): Promise<RecordAuthResponse<RecordModel>> {
    return this.pb.collection('users').authWithPassword(username, password);
  }

  async getStudents() {
    return this.pb.collection('users').getFullList({filter: "isMentor = false"});
  }

  async getStudent(id: string){
      return this.pb.collection('users').getOne<User>(id)
  }

  async createUser(user: NewUser){

    return this.pb.collection('users').create({ ...user, passwordConfirm: user.password});
  }

  async createStudentGroup(groupName: string){
    return this.pb.collection('Students_Group').create({name: groupName})
  }

  async getStudentGroups(){
    return this.pb.collection('Students_Group').getFullList();
  }

  async setStudentsGroup( {ids, group} : {ids: string[], group:string}){
    const url = '/api/users/set-group';
    return this.pb.send(url,{ 
      method: 'POST',
      body: {ids, group}
    })
  }


}