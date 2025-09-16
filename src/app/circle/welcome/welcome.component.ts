import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChatService } from 'src/app/services/chat.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent {
  status = '';
  loader:boolean=false
constructor(private route: Router, public chatService: ChatService) {}
ngOnInit() {
    // Start pinging
    this.loader=true
    this.chatService.startPinging();

    // Subscribe to status$ and log status to console
    this.chatService.status$.subscribe(status => {
      this.status = status;
      this.servercheck(this.status)
      console.log('Server status:', status);
    });
  }
  servercheck(status:any){
    if(status=='online'){
      this.loader=false
      setTimeout(() => {
        this.route.navigate(['/logincheck']);
      }, 2000);
    } 
    if(status=='connecting'){
      this.loader=true
    }
  }
}
 
