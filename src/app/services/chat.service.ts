import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { interval, of, Subscription } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
export interface ChatMessage {
  id: string;
  user: string;
  text?: string;
  image?: string;
  stickerId?: string;
  time: string;
  status: 'sent' | 'pending' | 'failed';
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private socket!: Socket;
  private localKey = 'chat_app';

  // Observables for the component
  public messages$ = new BehaviorSubject<ChatMessage[]>([]);
  public typingUsers$ = new BehaviorSubject<string[]>([]);
  public status$ = new BehaviorSubject<'offline' | 'connecting' | 'online'>('offline');

  constructor(private http: HttpClient) { 
    
  }
   private pingSub?: Subscription;
  private pingUrl = 'https://sarabe.onrender.com/ping';
  startPinging() {
    // Set initial status to connecting
    this.status$.next('connecting');

    // Ping every 2 seconds until we get a successful response
    this.pingSub = interval(2000)
      .pipe(
        switchMap(() => this.http.get<{ status: string }>(this.pingUrl).pipe(
          catchError(() => of(null))
        ))
      )
      .subscribe(res => {
        if (res && res.status === 'ok') {
          this.status$.next('online');
          this.pingSub?.unsubscribe(); // stop pinging once online
        } else {
          this.status$.next('connecting');
        }
      });
  }
   
}
