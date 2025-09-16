import { Component, OnInit, OnDestroy } from '@angular/core';
import { io, Socket } from 'socket.io-client';

interface ChatMessage {
  user: string;
  text: string;
  time: string;
}

@Component({
  selector: 'app-chatroom',
  templateUrl: './chatroom.component.html',
  styleUrls: ['./chatroom.component.css']
})
export class ChatroomComponent implements OnInit, OnDestroy {
  private socket!: Socket;

  messages: ChatMessage[] = [];
  newMessage: string = '';
  username: string = '';
  typingUsers: Set<string> = new Set();

  ngOnInit(): void {
    this.socket = io('https://sarabe.onrender.com');

    // ✅ Load username directly from localStorage
    const storedUser = localStorage.getItem('loggedUser');
    if (storedUser) {
      this.username = storedUser;
      this.socket.emit('setUsername', this.username);
      console.log('➡️ Username set from localStorage:', this.username);
    }

    // Incoming chat messages
    this.socket.on('chat:message', (msg: ChatMessage) => {
      console.log('⬅️ Incoming message:', msg);
      this.messages.push(msg);
    });

    // Typing indicator
    this.socket.on('chat:typing', (data: { user: string; isTyping: boolean }) => {
      console.log('⬅️ Incoming typing event:', data);
      if (data.isTyping) {
        this.typingUsers.add(data.user);
      } else {
        this.typingUsers.delete(data.user);
      }
    });

    // Debug connection
    this.socket.on('connect', () => {
      console.log('✅ Connected to server with id:', this.socket.id);
    });
  }

  ngOnDestroy(): void {
    this.socket.disconnect();
  }

  sendMessage(): void {
    if (this.newMessage.trim() && this.username.trim()) {
      console.log('➡️ Sending chat:message:', this.newMessage);
      this.socket.emit('chat:message', this.newMessage);
      this.newMessage = '';
      this.sendTyping(false);
    }
  }

  sendTyping(isTyping: boolean): void {
    if (this.username.trim()) {
      console.log('➡️ Sending chat:typing:', isTyping);
      this.socket.emit('chat:typing', isTyping);
    }
  }
}
