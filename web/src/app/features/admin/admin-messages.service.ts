// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: admin-messages.service.ts
// ONE service for my inbox endpoints (/api/admin/messages…).
// Project convention: READ the list → httpResource; mark read/unread → HttpClient.
// It also holds `unreadCount`, a signal SHARED by the admin top bar (the
// badge) and the messages page: the page updates it, the badge follows
// (the same "whiteboard" pattern as pendingCount for comments).
// Used by: messages-page, admin-layout.
// ──────────────────────────────────────────────────────────────────────

import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable, Signal, inject, signal } from '@angular/core';
import { API_BASE_URL } from '@core/api/api.config';
import { AdminMessageList, MessageFilter } from './message.model';

@Injectable({ providedIn: 'root' })
export class AdminMessagesService {
  private readonly http = inject(HttpClient);
  private readonly url = `${inject(API_BASE_URL)}/admin/messages`;

  /** How many messages I haven't read: the badge. null = not known yet. */
  readonly unreadCount = signal<number | null>(null);

  /** GET /api/admin/messages?filter=… (reloads by itself when the tab changes). */
  loadMessages(filter: Signal<MessageFilter>) {
    return httpResource<AdminMessageList>(() => ({ url: this.url, params: { filter: filter() } }));
  }

  /** Asks once for the counts (the badge), e.g. when the admin area opens. Errors are ignored: it's a hint. */
  refreshUnreadCount(): void {
    this.http.get<AdminMessageList>(this.url, { params: { filter: 'unread' } }).subscribe({
      next: (list) => this.unreadCount.set(list.counts.unread),
      error: () => {},
    });
  }

  /** POST /:id/read → 204 */
  markRead(id: number) {
    return this.http.post<void>(`${this.url}/${id}/read`, {});
  }

  /** POST /:id/unread → 204 */
  markUnread(id: number) {
    return this.http.post<void>(`${this.url}/${id}/unread`, {});
  }
}
