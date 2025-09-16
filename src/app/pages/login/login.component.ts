import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginUsername = '';
  loginPassword = '';

  private users = [
    { id: 'Sara', pw: '1995', gen:'male' },
    { id: 'Kylie', pw: '1995', gen:'female' }
  ];

  constructor(private router: Router) {}

  login() {
    const user = this.users.find(u => u.id === this.loginUsername && u.pw === this.loginPassword);
    if (user) {
      this.router.navigate(['/chat', user.id]);
    } else {
      alert('Invalid username or password');
    }
  }
  
}