import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-mi-lista-todos',
  imports: [RouterLink],
  templateUrl: './mi-lista-todos.html',
  styleUrl: './mi-lista-todos.css',
})
export class MiListaTodos {
  list: any[] = [];
    
  moverAnime(anime: any, event: Event) {
    const selectElement = event.target as HTMLSelectElement | null;
    if (!selectElement || !anime) return;

    const listaDestinoKey: string = selectElement.value;

    if (!listaDestinoKey || listaDestinoKey === '0') return;

    const listaDestino: any[] = JSON.parse(localStorage.getItem(listaDestinoKey) || '[]');

    const yaExiste = listaDestino.some(a => a.mal_id === anime.mal_id);
    if (!yaExiste) {
        listaDestino.push(anime);
        localStorage.setItem(listaDestinoKey, JSON.stringify(listaDestino));
    }

    alert('Anime añadido a ' + listaDestinoKey);
  }

  eliminarAnime(anime: any) {
    if (!anime) return;

    const listas = ['miListaTodos', 'miListaViendo', 'miListaCompletados', 'miListaPlaneados', 'miListaFavoritos'];

    listas.forEach(listaKey => {
        const lista: any[] = JSON.parse(localStorage.getItem(listaKey) || '[]');
        const nuevaLista = lista.filter(a => a.mal_id !== anime.mal_id);
        localStorage.setItem(listaKey, JSON.stringify(nuevaLista));
    });

    alert(`Anime "${anime.title}" eliminado`);
    this.updateList();
  }

  updateList() {
    this.list = JSON.parse(localStorage.getItem('miListaTodos') || '[]');
  }

  ngOnInit() {
    this.list = JSON.parse(localStorage.getItem('miListaTodos') || '[]');
  }

}
