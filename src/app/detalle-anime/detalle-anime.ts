import { Component, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalle-anime',
  imports: [],
  templateUrl: './detalle-anime.html',
  styleUrl: './detalle-anime.css',
})
export class DetalleAnime {
  animeId: string | null = null;
  urlAnime: string = '';
  animeData: any;
  animeEpisodios: any[] = [];
  animeReviews: any[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.animeId = this.route.snapshot.paramMap.get('id');
    this.route.paramMap.subscribe(params => {
      this.animeId = params.get('id');
    });

    if (this.animeId) {
      this.urlAnime = 'https://api.jikan.moe/v4/anime/' + this.animeId;
    }

    this.obtenerAnime();
    this.obtenerEpisodios();
    this.obtenerReviews();
  }

  obtenerAnime() {
    fetch(this.urlAnime)
      .then(res => res.json())
      .then(data => {
        this.animeData = data.data;
      });
  }
  obtenerEpisodios() {
    fetch('https://api.jikan.moe/v4/anime/' + this.animeId + '/episodes')
      .then(res => res.json())
      .then(data => {
        this.animeEpisodios = data.data;
      });
  }
  obtenerReviews() {
    fetch('https://api.jikan.moe/v4/anime/' + this.animeId + '/reviews')
      .then(res => res.json())
      .then(data => {
        this.animeReviews = data.data;
      });
  }

  agregarMiLista() {
    if (!this.animeData) return;

    const key = 'miListaTodos';
    const listaActual = JSON.parse(localStorage.getItem(key) || '[]');

    const existe = listaActual.some((anime: any) => anime.mal_id === this.animeData.mal_id);
    if (existe) {
      alert('Este anime ya está en tu lista de Todos.');
      return;
    }

    listaActual.push(this.animeData);
    localStorage.setItem(key, JSON.stringify(listaActual));

    alert('Anime agregado a Todos!');
  }
}
