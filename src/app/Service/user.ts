import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService { 
  
  constructor(private _http: HttpClient) {}

  addUser(data:any){
    return this._http.post('http://localhost:3000/users',data);
  }

  GetUsers(){
    return this._http.get('http://localhost:3000/users');
  }

  deleteuser(id:number){
    return this._http.delete(`http://localhost:3000/users/${id}`);
  }

   updateUser(id:number,data:any){
    return this._http.put(`http://localhost:3000/users/${id}`,data);
  }
}
