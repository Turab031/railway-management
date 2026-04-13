import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TrainService } from '../../../core/services/train.service';
import { BookingService } from '../../../core/services/booking.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboardComponent implements OnInit {
  trainService = inject(TrainService);
  bookingService = inject(BookingService);

  totalTrains = signal(0);
  totalBookings = signal(0);
  totalSeats = signal(0);
  bookedSeats = signal(0);

  ngOnInit(): void {
    this.trainService.getAllTrains().subscribe(trains => {
      this.totalTrains.set(trains.length);
      this.totalSeats.set(trains.reduce((s, t) => s + t.totalSeats, 0));
    });
    this.bookingService.getAllBookings().subscribe(bookings => {
      this.totalBookings.set(bookings.length);
      this.bookedSeats.set(bookings.reduce((s, b) => s + b.seatCount, 0));
    });
  }
}