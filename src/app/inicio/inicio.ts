import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-inicio',
  imports: [HttpClientModule, FormsModule, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {

  query: string = '';
  resultados: any[] = [];
  topAnimes: any[] = [];
  proximamenteAnimes: any[] = [];
  private API_URL = 'https://api.jikan.moe/v4';

  constructor(private http: HttpClient) {}

  buscarAnime() {
    if (!this.query) return;

    this.http.get(`${this.API_URL}/anime?q=${encodeURIComponent(this.query)}`)
      .subscribe({
        next: (res: any) => {
          this.resultados = res.data;
        },
        error: (err) => console.error('Error API Jikan:', err)
      });
  }
  obtenerTopAnimes() {
    const url = `${this.API_URL}/top/anime?limit=20`;

    this.http.get(url)
      .subscribe({
        next: (res: any) => {
          this.topAnimes = res.data;
        },
        error: (err) => console.error('Error API Jikan:', err)
      });
  }
  obtenerProximamenteAnimes() {
    const url = `${this.API_URL}/top/anime?filter=upcoming&limit=20`;

    this.http.get(url)
      .subscribe({
        next: (res: any) => {
          this.proximamenteAnimes = res.data;
        },
        error: (err) => console.error('Error API Jikan:', err)
      });
  }

  ngOnInit() {
    this.obtenerTopAnimes();
    this.obtenerProximamenteAnimes();
  }
}

