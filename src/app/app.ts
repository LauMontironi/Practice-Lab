import { Component, signal } from '@angular/core';

import { EventCreate } from "./components/event-create/event-create";
import { EventList } from "./components/event-list/event-list";
import { iEvent } from './interfaces/ievents';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  imports: [ RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {




}

