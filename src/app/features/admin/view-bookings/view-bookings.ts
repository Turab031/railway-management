import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../../core/services/booking.service';
import { Booking } from '../../../core/models/booking.model';

@Component({
  selector: 'app-view-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-bookings.html'
})
export class ViewBookingsComponent implements OnInit {
  bookingService = inject(BookingService);
  bookings = signal<Booking[]>([]);
  loading = signal(true);

  ngOnInit(): void {
    this.bookingService.getAllBookings().subscribe({
      next: b => { this.bookings.set(b); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}