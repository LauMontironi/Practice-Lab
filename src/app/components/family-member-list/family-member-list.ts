import { Component, input, output } from '@angular/core';
import { iChild } from '../../interfaces/ichild';
import { DatePipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-family-member-list',
  standalone: true,
  imports: [DatePipe, CommonModule],
  templateUrl: './family-member-list.html',
  styleUrl: './family-member-list.css',
})
export class FamilyMemberList {
  children = input<iChild[]>([]);
  mode = input<string>('child'); // Para saber si dice 'Children' o 'Familiares'

  // Creamos este output para que el borrado funcione en la página principal
  deleteRequested = output<number>();

  delete($index: number) {
    // avisamos fuera para que se borre de la lista real
    this.deleteRequested.emit($index);
  }
}