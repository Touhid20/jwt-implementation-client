import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {

  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor() { }

  private hasToken(): boolean {
    const token = localStorage.getItem('jwtToken');
    const roles = localStorage.getItem('roles');
    return !!(token && roles);
  }

  public setRoles(roles: any[]): void {
    localStorage.setItem('roles', JSON.stringify(roles));
  }

  public getRoles(): any[] {
    const roles = localStorage.getItem('roles');
    return roles ? JSON.parse(roles) : [];
  }

  public setToken(jwtToken: string): void {
    localStorage.setItem('jwtToken', jwtToken);
    this.loggedIn.next(this.hasToken());
  }

  public getToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  public clear(): void {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('roles');
    this.loggedIn.next(false);
  }


  public isLoggedIn(){
    return this.getRoles() && this.getToken();
  }

}
