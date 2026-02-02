import { Component, input, output } from '@angular/core';
import { iChild } from '../../interfaces/ichild';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-family-member-create',
  imports: [DatePipe, FormsModule],
  templateUrl: './family-member-create.html',
  styleUrl: './family-member-create.css',
})
export class FamilyMemberCreate {

  mode = input<string>('child'); // Recibe 'child' o 'member'

  newChild: iChild ={
    genero: '', name: '', birthday: new Date() , notes: undefined
  
}
  
  child_created = output<iChild>();
  
  handleClick() {
    this.child_created.emit(this.newChild);
    this.newChild = { genero : '' , name: '', birthday: new Date(), notes: '' };
  }
 }


