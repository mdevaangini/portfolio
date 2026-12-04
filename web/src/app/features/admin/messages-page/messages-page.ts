// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: messages-page.ts
// /admin/messages?filter=unread : my INBOX (the contact form's messages).
//   • the tab lives in the URL (?filter=…), like the Comments page
//   • each message: name, email (a mailto: link to answer), date, text;
//     unread ones stand out; Mark as read / unread
//   • actions: lock the card (busyId) → API → reload the list
//   • every fresh list updates the badge in the top bar (unreadCount)
// ──────────────────────────────────────────────────────────────────────

import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { AdminMessagesService } from '../admin-messages.service';
import { apiErrorMessage } from '../api-error';
import { AdminMessage, MessageFilter } from '../message.model';

@Component({
  selector: 'app-messages-page',
  imports: [DatePipe, RouterLink],
  templateUrl: './messages-page.html',
  styleUrl: './messages-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagesPage {
  private readonly messagesService = inject(AdminMessagesService);

  /** From the URL: /admin/messages?filter=unread. Anything else → all. */
  readonly filter = input<string>();
  protected readonly current = computed<MessageFilter>(() => (this.filter() === 'unread' ? 'unread' : 'all'));

  /** The list for the current tab (reloads by itself when the tab changes). */
  protected readonly messages = this.messagesService.loadMessages(this.current);
  protected readonly rows = computed(() => (this.messages.hasValue() ? this.messages.value().data : []));
  protected readonly counts = computed(() => (this.messages.hasValue() ? this.messages.value().counts : null));

  /** The message whose action is running (its button is disabled meanwhile). */
  protected readonly busyId = signal<number | null>(null);
  /** Shown only when something went wrong. */
  protected readonly error = signal('');

  constructor() {
    // Every fresh list brings fresh counts → the badge in the top bar follows.
    effect(() => {
      const counts = this.counts();
      if (counts) this.messagesService.unreadCount.set(counts.unread);
    });
  }

  /** A ready-made reply in my email app: "Re: your message on my portfolio". */
  protected mailto(message: AdminMessage): string {
    return `mailto:${message.email}?subject=${encodeURIComponent('Re: your message on my portfolio')}`;
  }

  protected toggleRead(message: AdminMessage): void {
    const action = message.readAt ? this.messagesService.markUnread(message.id) : this.messagesService.markRead(message.id);
    this.run(message, action);
  }

  /** Runs one action: lock the card, call the API, then reload the list or show the error. */
  private run(message: AdminMessage, action: Observable<unknown>): void {
    this.busyId.set(message.id);
    this.error.set('');
    action.subscribe({
      next: () => {
        this.busyId.set(null);
        this.messages.reload(); // fresh list + fresh counts (→ the badge)
      },
      error: (error: unknown) => {
        this.busyId.set(null);
        this.error.set(apiErrorMessage(error));
      },
    });
  }
}
