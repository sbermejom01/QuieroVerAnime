import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-descubrir',
  imports: [HttpClientModule, FormsModule, RouterLink],
  templateUrl: './descubrir.html',
  styleUrl: './descubrir.css',
})
export class Descubrir {

  anime: any;
  private API_URL = 'https://api.jikan.moe/v4';

  constructor(private http: HttpClient) {}

  obtenerRandomAnime() {
    const url = `${this.API_URL}/random/anime`;

    this.http.get(url)
      .subscribe({
        next: (res: any) => {
          this.anime = res.data;
        },
        error: (err) => console.error('Error API Jikan:', err)
      });
  }

  agregarMiLista() {
    if (!this.anime) return;

    const key = 'miListaTodos';
    const listaActual = JSON.parse(localStorage.getItem(key) || '[]');

    const existe = listaActual.some((anime: any) => anime.mal_id === this.anime.mal_id);
    if (existe) {
      alert('Este anime ya está en tu lista de Todos.');
      return;
    }

    listaActual.push(this.anime);
    localStorage.setItem(key, JSON.stringify(listaActual));

    alert('Anime agregado a Todos!');
  }

  ngOnInit() {
    this.obtenerRandomAnime();
  }

}
