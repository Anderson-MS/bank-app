//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-login',
//  imports: [],
//  templateUrl: './login.html',
//  styleUrl: './login.css',
//})
//export class Login {
//
//}
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styles: [`.center{display:flex;flex-direction:column;align-items:center;margin-top:60px}`]
})
export class LoginComponent {
  constructor(private router: Router) {}
  enter(){ this.router.navigate(['/dashboard']); }
}

