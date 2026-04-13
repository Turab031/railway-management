import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TrainService } from '../../../core/services/train.service';
import { BookingService } from '../../../core/services/booking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  auth = inject(AuthService);
  trainService = inject(TrainService);
  bookingService = inject(BookingService);

  totalTrains = signal(0);
  myBookings = signal(0);
  availableSeats = signal(0);

  ngOnInit(): void {
    this.trainService.getAllTrains().subscribe(trains => {
      this.totalTrains.set(trains.length);
      this.availableSeats.set(trains.reduce((s, t) => s + t.availableSeats, 0));
    });
    this.bookingService.getMyBookings().subscribe(b => this.myBookings.set(b.length));
  }
}