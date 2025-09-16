import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core'; 
import { ChatService, ChatMessage } from '../../services/chat.service'; 

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('chatBox') private chatBox!: ElementRef;

  username = '';
  message = '';
  messages: ChatMessage[] = [];
  joined = false;
  typingUsers: string[] = [];
  typingTimeout: any;
  userColors: { [key: string]: string } = {};

  constructor( public chatService: ChatService) {}

ngOnInit(): void {
//   let userdata = localStorage.getItem("loggedUser")
//   this.username = userdata ?? "Test";
//   if (!this.username) return;

//   this.joined = true;

//   // Load local messages
//   this.messages = this.chatService.loadLocalMessages();

//   // Start server ping
//   this.chatService.startPinging();

//   this.chatService.status$.subscribe(status => {
//     if (status === 'online') {
//       // Connect socket
//       this.chatService.connectSocket();

//       // Send username immediately after connecting
//       if (this.chatService.socket) {
//         this.chatService.socket.emit('setUsername', this.username);
//       }

//       // Retry unsent messages once
//       this.chatService.retryUnsentMessages();

//       // Listen for incoming messages from server
//       if (this.chatService.socket) {
//         this.chatService.socket.on('chat:message', (msg: any) => {
//           const messageWithStatus = { ...msg, status: 'sent' };
//           this.chatService.saveMessageLocally(messageWithStatus);
//           this.messages.push(messageWithStatus);
//         });
//       }

//       // Listen for typing events
//       this.chatService.onTyping(data => {
//         if (data.isTyping) {
//           if (!this.typingUsers.includes(data.user)) this.typingUsers.push(data.user);
//         } else {
//           this.typingUsers = this.typingUsers.filter(u => u !== data.user);
//         }
//       });
//     }
//   });
}



  ngAfterViewChecked(): void {
    // this.scrollToBottom();
  }

//   scrollToBottom(): void {
//     try {
//       this.chatBox.nativeElement.scrollTop = this.chatBox.nativeElement.scrollHeight;
//     } catch {}
//   }

//   sendMessage() {
//     if (!this.message.trim()) return;

//     const msg: ChatMessage = {
//       id: Date.now().toString() + Math.floor(Math.random() * 1000).toString(),
//       user: this.username,
//       text: this.message,
//       time: new Date().toISOString(),
//       status: 'pending'
//     };

//     // Save locally
//     this.chatService.saveMessageLocally(msg);
//     this.messages.push(msg);

//     // Send to server
//     this.chatService.sendMessageToServer(msg);

//     // Mark as sent (status update will be retried if failed)
//     msg.status = 'sent';
//     this.chatService.saveMessageLocally(msg);

//     this.message = '';
//   }

//   getUserColor(username: string): string {
//     if (!this.userColors[username]) {
//       const colors = ['#e74c3c','#3498db','#e67e22'];
//       this.userColors[username] = colors[Math.floor(Math.random() * colors.length)];
//     }
//     return this.userColors[username];
//   }

//   onMessageInput() {
//     if (!this.chatService.socket) return;
//     this.chatService.sendTyping(true);
//     clearTimeout(this.typingTimeout);
//     this.typingTimeout = setTimeout(() => this.chatService.sendTyping(false), 2000);
//   }
}
