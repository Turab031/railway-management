import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrainService } from '../../../core/services/train.service';
import { Train } from '../../../core/models/train.model';
import { BookModalComponent } from '../../../shared/book-modal/book-modal';

@Component({
  selector: 'app-train-list',
  standalone: true,
  imports: [CommonModule, BookModalComponent],
  templateUrl: './train-list.html'
})
export class TrainListComponent implements OnInit {
  trainService = inject(TrainService);
  trains = signal<Train[]>([]);
  loading = signal(true);
  selectedTrain = signal<Train | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.trainService.getAllTrains().subscribe({
      next: (t) => { this.trains.set(t); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  openBook(train: Train): void {
    this.selectedTrain.set(train);
  }

  onModalClosed(booked: boolean): void {
    this.selectedTrain.set(null);
    if (booked) this.load();
  }
}