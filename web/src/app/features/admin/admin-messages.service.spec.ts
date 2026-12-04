// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: admin-messages.service.spec.ts
// The inbox badge: refreshUnreadCount asks the API and puts counts.unread
// into the shared signal. Fake backend: HttpTestingController.
// Run: `npm test` in web/.
// ──────────────────────────────────────────────────────────────────────

import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AdminMessagesService } from './admin-messages.service';

describe('AdminMessagesService', () => {
  it('refreshUnreadCount puts the unread count into the badge signal', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const service = TestBed.inject(AdminMessagesService);
    const http = TestBed.inject(HttpTestingController);

    expect(service.unreadCount()).toBeNull();
    service.refreshUnreadCount();

    http
      .expectOne((req) => req.url === '/api/admin/messages' && req.params.get('filter') === 'unread')
      .flush({ data: [], counts: { unread: 2, total: 9 } });

    expect(service.unreadCount()).toBe(2);
    http.verify();
  });
});
