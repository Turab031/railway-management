import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../../core/services/booking.service';
import { Booking } from '../../../core/models/booking.model';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-bookings.html'
})
export class MyBookingsComponent implements OnInit {
  bookingService = inject(BookingService);
  bookings = signal<Booking[]>([]);
  loading = signal(true);

  ngOnInit(): void {
    this.bookingService.getMyBookings().subscribe({
      next: (b) => { this.bookings.set(b); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  cancel(id: number): void {
    if (!confirm('Cancel this booking?')) return;
    this.bookingService.cancelBooking(id).subscribe(() => {
      this.bookings.update(b => b.filter(x => x.id !== id));
    });
  }
}