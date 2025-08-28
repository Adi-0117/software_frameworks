import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

export interface ChatMessage {
  id?: string;
  user?: string;
  text: string;
  when?: number;
}

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:3000', {
      transports: ['websocket', 'polling']
    });
  }

  sendMessage(msg: ChatMessage) {
    this.socket.emit('chatMessage', msg);
  }

  onMessage(): Observable<ChatMessage> {
    return new Observable((observer) => {
      const handler = (message: ChatMessage) => observer.next(message);
      this.socket.on('chatMessage', handler);
      return () => this.socket.off('chatMessage', handler);
    });
  }
}
