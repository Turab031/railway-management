import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TrainService } from '../../../core/services/train.service';
import { Train, CreateTrainRequest } from '../../../core/models/train.model';

@Component({
  selector: 'app-manage-trains',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-trains.html'
})
export class ManageTrainsComponent implements OnInit {
  trainService = inject(TrainService);
  trains = signal<Train[]>([]);
  loading = signal(true);
  showForm = signal(false);
  editId = signal<number | null>(null);
  formError = '';
  formLoading = false;

  form: CreateTrainRequest = this.emptyForm();

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.trainService.getAllTrains().subscribe({
      next: t => { this.trains.set(t); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  openCreate(): void {
    this.form = this.emptyForm();
    this.editId.set(null);
    this.showForm.set(true);
    this.formError = '';
  }

  openEdit(train: Train): void {
    this.form = {
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      sourceStation: train.sourceStation,
      destinationStation: train.destinationStation,
      departureTime: train.departureTime,
      arrivalTime: train.arrivalTime,
      totalSeats: train.totalSeats
    };
    this.editId.set(train.id);
    this.showForm.set(true);
    this.formError = '';
  }

  save(): void {
    this.formLoading = true;
    this.formError = '';
    const op = this.editId()
      ? this.trainService.updateTrain(this.editId()!, this.form)
      : this.trainService.createTrain(this.form);

    op.subscribe({
      next: () => { this.showForm.set(false); this.load(); this.formLoading = false; },
      error: (e) => { this.formError = e.error?.message || 'Operation failed'; this.formLoading = false; }
    });
  }

  delete(id: number): void {
    if (!confirm('Delete this train?')) return;
    this.trainService.deleteTrain(id).subscribe(() => this.load());
  }

  private emptyForm(): CreateTrainRequest {
    return { trainNumber: '', trainName: '', sourceStation: '', destinationStation: '', departureTime: '', arrivalTime: '', totalSeats: 100 };
  }
}