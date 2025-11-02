import { Component, Injectable, OnInit } from '@angular/core';
import { UserAuthService } from '../_services/user-auth.service';
import { Router } from '@angular/router';
import { UserService } from '../_services/user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})

@Injectable({
  providedIn: 'root'
})
export class HeaderComponent{


  isLoggedIn: boolean = false;

  constructor(
    private userAuthService: UserAuthService,
    private router: Router,
    public userService: UserService
  ) {}

  ngOnInit(): void {
    this.userAuthService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });
  }

  logOut(): void {
    this.userAuthService.clear();
    this.router.navigate(['/home']);
  }

}
