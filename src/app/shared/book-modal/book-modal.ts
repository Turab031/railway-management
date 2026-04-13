import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Train } from '../../core/models/train.model';
import { BookingService } from '../../core/services/booking.service';

@Component({
  selector: 'app-book-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-modal.html'
})
export class BookModalComponent {
  @Input() train!: Train;
  @Output() closed = new EventEmitter<boolean>();

  seatCount = 1;
  loading = false;
  error = '';
  success = false;

  bookingService = inject(BookingService);

  get maxSeats(): number {
    return Math.min(this.train.availableSeats, 6);
  }

  confirm(): void {
    this.loading = true;
    this.error = '';
    this.bookingService.bookTrain({ trainId: this.train.id, seatCount: this.seatCount }).subscribe({
      next: () => {
        this.success = true;
        this.loading = false;
        setTimeout(() => this.closed.emit(true), 1500);
      },
      error: (e) => {
        this.error = e.error?.message || 'Booking failed. Try again.';
        this.loading = false;
      }
    });
  }

  close(): void {
    this.closed.emit(false);
  }
}