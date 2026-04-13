import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Booking, CreateBookingRequest } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private api = `${environment.apiUrl}/bookings`;

  constructor(private http: HttpClient) {}

  bookTrain(req: CreateBookingRequest): Observable<Booking> {
    return this.http.post<Booking>(this.api, req);
  }

  getMyBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.api}/my`);
  }

  getAllBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.api);
  }

  cancelBooking(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}