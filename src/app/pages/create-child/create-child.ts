import { Component, OnInit } from '@angular/core'; // Importamos OnInit
import { FamilyMemberCreate } from '../../components/family-member-create/family-member-create';
import { FamilyMemberList } from '../../components/family-member-list/family-member-list';
import { iChild } from '../../interfaces/ichild';
import { ActivatedRoute } from '@angular/router'; // Importante para leer la URL

@Component({
  selector: 'app-create-child',
  standalone: true,
  imports: [FamilyMemberCreate, FamilyMemberList],
  templateUrl: './create-child.html',
  styleUrl: './create-child.css',
})
export class CreateChild implements OnInit { // Añadimos implements OnInit
  
  allChildren: iChild[] = [];
  type: string = 'child'; // Variable para saber si es 'child' o 'member'

  // El constructor es donde "inyectamos" las herramientas de Angular
  constructor(private route: ActivatedRoute) {}

  // ngOnInit se ejecuta automáticamente cuando la página carga
  ngOnInit(): void {
    // Escuchamos la URL por si cambia el parámetro :type
    this.route.params.subscribe(params => {
      this.type = params['type']; 
      console.log('Estamos en modo:', this.type);
    });
  }

  onChildCreated(newChild: iChild) {
    this.allChildren = [...this.allChildren, newChild];
  }


onDeleteChild(index: number) {
  this.allChildren.splice(index, 1);
  // Refrescamos la referencia para que Angular detecte el cambio
  this.allChildren = [...this.allChildren];
}
}