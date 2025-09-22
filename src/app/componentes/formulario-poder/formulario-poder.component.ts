import { Component } from '@angular/core';
import { Power } from 'src/app/services/power.service';

@Component({
  selector: 'app-formulario-poder',
  templateUrl: './formulario-poder.component.html',
  styleUrls: ['./formulario-poder.component.scss']
})
export class FormularioPoderComponent {

  powers: Power[] = [];
  selectedPower: Power | null = null;
  displayDialog: boolean = false;
  constructor() { }

  openNew(){

  }

  deletePower(id:any){

  }

  savePower(){

  }

  updatePower(power: Power){

  }
}
