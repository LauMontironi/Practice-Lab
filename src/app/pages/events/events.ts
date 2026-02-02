import { EventCreate } from './../../components/event-create/event-create';
import { Component } from '@angular/core';
import { iEvent } from '../../interfaces/ievents';
import { EventList } from '../../components/event-list/event-list';     // Ajusta la ruta

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [EventCreate, EventList], // Importamos los hijos
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  allEvents: iEvent[] = [];
  
  onEventCreated($event: iEvent) {
    // Usamos spread para que Angular detecte el cambio de referencia
    this.allEvents = [...this.allEvents, $event];
  }

  // Nueva función para borrar
  onRemoveEvent(index: number) {
    this.allEvents.splice(index, 1);
    this.allEvents = [...this.allEvents]; // Refrescar referencia
  }
}