import { CommonModule, DatePipe } from '@angular/common';
import { iEvent } from './../../interfaces/ievents';
import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-create',
  imports: [ FormsModule, CommonModule],
  templateUrl: './event-create.html',
  styleUrl: './event-create.css',
})
export class EventCreate {

newEvent: iEvent = {
  family_id: 0,
  child_id: 0,
  created_by: undefined,
  title: '',
  start_at: undefined,
  end_at: undefined,
  location: '',
  notes: ''
}

  eventCreated = output<iEvent>()

  handleClick() {
    this.eventCreated.emit(this.newEvent)
    this.newEvent = {
        family_id: 0,
        child_id: 0,
        created_by: undefined,
        title: '',
        start_at: undefined,
        end_at: undefined,
        location: '',
        notes: ''
    }
  }

}
