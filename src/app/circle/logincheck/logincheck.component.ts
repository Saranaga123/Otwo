import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChatService } from 'src/app/services/chat.service';

@Component({
  selector: 'app-logincheck',
  templateUrl: './logincheck.component.html',
  styleUrls: ['./logincheck.component.css']
})
export class LogincheckComponent {
  status = '';
  loader:boolean=false
  loginUsername:any="";
  loginPassword:any="";
  loggedUser: string | null = null;
  private users = [
    { id: 'Asad', pw: '1995' },
    { id: 'Kylie', pw: '1995' }
  ];
constructor(private route: Router, public chatService: ChatService) {}
  ngOnInit() {
    // Check if a user is stored in localStorage
    const storedUser = localStorage.getItem('loggedUser');
    if (storedUser) {
      this.loggedUser = storedUser;
    }
  }
error: string = '';
 login() {
  const user = this.users.find(
    u => u.id === this.loginUsername && u.pw === this.loginPassword
  );

  if (user) {
    this.loggedUser = user.id;
    localStorage.setItem('loggedUser', user.id);
    this.error = ''; // clear error
    this.todash(); // navigate to dashboard
  } else {
    this.error = 'Invalid username or password';
  }
}
  logout() {
    localStorage.removeItem('loggedUser');
    this.loggedUser = null;
    this.loginUsername = '';
    this.loginPassword = '';
  }

  // Called when user clicks on the stored username div
  userClick() {
    if (this.loggedUser) {
      this.todash()
    }
  }

  todash(){
    this.route.navigate(['/dash']);
  }
}
 
