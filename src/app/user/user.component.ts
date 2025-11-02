import { Component, OnInit } from '@angular/core';
import { UserService } from '../_services/user.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit {


   message:any;
  constructor(private userSevice: UserService) { }


  ngOnInit(): void {
    this.forUser();
    

  }

  forUser() {
    this.userSevice.forUser().subscribe(
      (response) => {
       this.message = response;
      },
      (error) => {
        console.log(error);
      }
    );

  }

  


}
