import { Component, ViewChild } from '@angular/core';
import { RouterModule, RouterOutlet } from "@angular/router";
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-mi-lista',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './mi-lista.html',
  styleUrl: './mi-lista.css',
})
export class MiLista {

  listTodos: any[] = [];
  listViendo: any[] = [];
  listCompletados: any[] = [];
  listPlaneados: any[] = [];
  listFavoritos: any[] = [];


  ngOnInit() {
    this.updateList();
  }

  updateList() {
    this.listTodos = JSON.parse(localStorage.getItem('miListaTodos') || '[]');
    this.listViendo = JSON.parse(localStorage.getItem('miListaViendo') || '[]');
    this.listCompletados = JSON.parse(localStorage.getItem('miListaCompletados') || '[]');
    this.listPlaneados = JSON.parse(localStorage.getItem('miListaPlaneados') || '[]');
    this.listFavoritos = JSON.parse(localStorage.getItem('miListaFavoritos') || '[]');
  }

}
