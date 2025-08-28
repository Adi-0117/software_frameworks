import { Component, OnInit, NgZone, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SocketService, ChatMessage } from '../../services/socket';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class ChatComponent implements OnInit {
  name: string = '';
  text: string = '';
  messages: ChatMessage[] = [];

  private isBrowser: boolean;

  constructor(
    private socketSvc: SocketService,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.socketSvc.onMessage().subscribe((msg) => {
      this.ngZone.run(() => {
        this.messages.push(msg);

        if (this.isBrowser) {
          setTimeout(() => {
            const box = document.getElementById('chatBox');
            if (box) box.scrollTop = box.scrollHeight;
          }, 0);
        }
      });
    });
  }

  send(): void {
    const trimmed = this.text.trim();
    if (!trimmed) return;
    this.socketSvc.sendMessage({
      user: this.name || 'Anonymous',
      text: trimmed,
      when: Date.now()
    });
    this.text = '';
  }
}
