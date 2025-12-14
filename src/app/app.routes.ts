import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Descubrir } from './descubrir/descubrir';
import { MiLista } from './mi-lista/mi-lista';
import { Buscador } from './buscador/buscador';
import { DetalleAnime } from './detalle-anime/detalle-anime';
import { MiListaTodos } from './mi-lista/mi-lista-todos/mi-lista-todos';
import { MiListaViendo } from './mi-lista/mi-lista-viendo/mi-lista-viendo';
import { MiListaCompletados } from './mi-lista/mi-lista-completados/mi-lista-completados';
import { MiListaPlaneados } from './mi-lista/mi-lista-planeados/mi-lista-planeados';
import { MiListaFavoritos } from './mi-lista/mi-lista-favoritos/mi-lista-favoritos';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    { path: 'inicio', component: Inicio},
    { path: 'mi-lista', component: MiLista,
        children: [
            { path: '', redirectTo: 'todos', pathMatch: 'full' },
            { path: 'todos', component: MiListaTodos},
            { path: 'viendo', component: MiListaViendo},
            { path: 'completados', component: MiListaCompletados},
            { path: 'planeados', component: MiListaPlaneados},
            { path: 'favoritos', component: MiListaFavoritos}
        ]
    },
    { path: 'buscador', component: Buscador},
    { path: 'descubrir', component: Descubrir},
    { path: 'anime/:id', component: DetalleAnime},
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
