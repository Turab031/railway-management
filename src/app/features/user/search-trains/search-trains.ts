import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TrainService } from '../../../core/services/train.service';
import { Train } from '../../../core/models/train.model';
import { BookModalComponent } from '../../../shared/book-modal/book-modal';

@Component({
  selector: 'app-search-trains',
  standalone: true,
  imports: [CommonModule, FormsModule, BookModalComponent],
  templateUrl: './search-trains.html'
})
export class SearchTrainsComponent {
  trainService = inject(TrainService);
  source = '';
  destination = '';
  results = signal<Train[]>([]);
  searched = signal(false);
  loading = signal(false);
  selectedTrain = signal<Train | null>(null);

  search(): void {
    if (!this.source || !this.destination) return;
    this.loading.set(true);
    this.trainService.searchTrains(this.source, this.destination).subscribe({
      next: (t) => { this.results.set(t); this.searched.set(true); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  openBook(train: Train): void { this.selectedTrain.set(train); }
  onModalClosed(booked: boolean): void { this.selectedTrain.set(null); if (booked) this.search(); }
}