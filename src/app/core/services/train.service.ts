import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Train, CreateTrainRequest } from '../models/train.model';

@Injectable({ providedIn: 'root' })
export class TrainService {
  private api = `${environment.apiUrl}/trains`;

  constructor(private http: HttpClient) {}

  getAllTrains(): Observable<Train[]> {
    return this.http.get<Train[]>(this.api);
  }

  getTrainById(id: number): Observable<Train> {
    return this.http.get<Train>(`${this.api}/${id}`);
  }

  searchTrains(source: string, destination: string): Observable<Train[]> {
    const params = new HttpParams()
      .set('source', source)
      .set('destination', destination);
    return this.http.get<Train[]>(`${this.api}/search`, { params });
  }

  createTrain(train: CreateTrainRequest): Observable<Train> {
    return this.http.post<Train>(this.api, train);
  }

  updateTrain(id: number, train: CreateTrainRequest): Observable<Train> {
    return this.http.put<Train>(`${this.api}/${id}`, train);
  }

  deleteTrain(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}