import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-buscador',
  imports: [RouterLink, FormsModule, HttpClientModule],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class Buscador {

  queryBuscador: string = '';
  resultados: any[] = [];
  filtros = {
    tipo: '',      
    estado: '',    
    notaMin: 0,    
    orden: 'score',   
    direccion: 'desc' 
  };

  private API_URL = 'https://api.jikan.moe/v4';

  constructor(private http: HttpClient) {}

  buscarAnime() {
    let params: string[] = [];

    if (this.queryBuscador.trim())
      params.push(`q=${encodeURIComponent(this.queryBuscador)}`);

    if (this.filtros.tipo) params.push(`type=${this.filtros.tipo}`);
    if (this.filtros.estado) params.push(`status=${this.filtros.estado}`);
    if (this.filtros.notaMin > 0) params.push(`min_score=${this.filtros.notaMin}`);
    if (this.filtros.orden) params.push(`order_by=${this.filtros.orden}`);
    if (this.filtros.direccion) params.push(`sort=${this.filtros.direccion}`);

    params.push('sfw=true');

    const url = `${this.API_URL}/anime?${params.join('&')}`;

    this.http.get(url).subscribe({
      next: (res: any) => this.resultados = res.data,
      error: (err) => console.error('Error API Jikan:', err)
    });
  }

  limpiar() {
    this.queryBuscador = '';
    this.filtros = {
      tipo: '',
      estado: '',
      notaMin: 0,
      orden: 'score',
      direccion: 'desc'
    };
    this.resultados = [];
  }

}
