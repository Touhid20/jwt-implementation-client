import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UserAuthService } from './user-auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  PATH_OF_API = "http://localhost:9091"
  requestHeader = new HttpHeaders(
    { "No-Auth": "True" }
  )

  constructor(
    private httpClient: HttpClient,
    private userAuthService: UserAuthService
  ) { }




  public login(loginData: NgForm) {
    return this.httpClient.post(`${this.PATH_OF_API}/authenticate`, loginData, { headers: this.requestHeader })
    // return this.httpClient.post(this.PATH_OF_API +"/authenticate",loginData)
  }

  public forUser() {
    return this.httpClient.get(this.PATH_OF_API + '/user/forUser', {
      responseType: 'text',
    });

  }

  public forAdmin() {
    return this.httpClient.get(this.PATH_OF_API + '/user/forAdmin', {
      responseType: 'text',
    });

  }

  roleMatch(allowedRoles: any): boolean {
    let isMatch = false;
    const userRoles: any = this.userAuthService.getRoles();

    if (userRoles != null && userRoles) {
      for (let i = 0; i < userRoles.length; i++)
        for (let j = 0; j < allowedRoles.length; j++) {
          if (userRoles[i].roleName === allowedRoles[j]) {
            isMatch = true;
            return isMatch;
          }
        }
    }
    return isMatch;
  }
}
