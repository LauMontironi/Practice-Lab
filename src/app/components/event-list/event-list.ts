import { DatePipe } from '@angular/common';
import { iEvent } from './../../interfaces/ievents';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = input<iEvent[]>([]);
  removeEvent = output<number>(); // Avisamos al padre con el index

  RemoveTask(index: number) {
    this.removeEvent.emit(index); // Emitimos el evento al padre
  }
}

