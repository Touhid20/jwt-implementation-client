import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UserService } from '../_services/user.service';
import { UserAuthService } from '../_services/user-auth.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  constructor(
    private userService: UserService,
    private userAuthService: UserAuthService,
    private router: Router

  ) { }

  ngOnInit(): void {

  }

  login(logiForm: NgForm) {
    this.userService.login(logiForm.value).subscribe(
      (Response: any) => {
        // console.log(Response.jwtToken);
        // console.log(Response.user.userName);
        // console.log(Response.user.role); 

        this.userAuthService.setRoles(Response.user.role);
        this.userAuthService.setToken(Response.jwtToken);

        const role = Response.user.role[0].roleName;
        if (role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/user']);
        }

      },
      (error) => {
        console.log(error);
      }
    );
  }




}
