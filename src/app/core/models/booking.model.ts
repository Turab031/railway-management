export interface Booking {
  id: number;
  userId: number;
  userName: string;
  trainId: number;
  trainName: string;
  trainNumber: string;
  sourceStation: string;
  destinationStation: string;
  departureTime: string;
  seatCount: number;
  bookingDate: string;
  status: 'Confirmed' | 'Cancelled';
}

export interface CreateBookingRequest {
  trainId: number;
  seatCount: number;
}