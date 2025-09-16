import { Component, OnInit } from '@angular/core'; 
import { Router } from '@angular/router';
interface User {
  id: string;
  pw: string;
  profilePic: string;
}
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  users: User[] = [];
  loginUsername = '';
  loginPassword = '';
  loggedUser: User | null = null;
  error: string = '';
constructor(private route: Router) {}
  ngOnInit() {
    // Load users JSON (could be from assets/users.json via HttpClient)
    this.users = [
      { id: 'Asad', pw: '1995', profilePic: '' },
      { id: 'Kylie', pw: '1995', profilePic: '' }
    ];

    // Check localStorage for logged user
    const storedUser = localStorage.getItem('loggedUser');
    if (storedUser) {
      const found = this.users.find(u => u.id === storedUser);
      if (found) this.loggedUser = found;
    }
  }

  login() {
    const user = this.users.find(
      u => u.id === this.loginUsername && u.pw === this.loginPassword
    );

    if (user) {
      this.loggedUser = user;
      localStorage.setItem('loggedUser', user.id);
      this.error = '';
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

  onImageSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        if (this.loggedUser) {
          this.loggedUser.profilePic = base64;

          // Optionally persist in localStorage for demo
          localStorage.setItem('userProfilePic', base64);
        }
      };
      reader.readAsDataURL(file);
    }
  }
  chat(){
    this.route.navigate(['/chatroom']);
  }
}