import { Component, inject, signal } from '@angular/core';
import { PaisesService } from '../../services/paises-service';
import { Pais } from '../../models/pais-interface';

@Component({
  selector: 'app-pais-component',
  imports: [],
  standalone: true,
  templateUrl: './pais-component.html',
  styleUrl: './pais-component.css',
})
export class PaisComponent {
  private paisService = inject(PaisesService);
  paises = signal<Pais[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  constructor() {
    this.cargarPais();
  }
  cargarPais(): void {
    this.paisService.obtenerPaises().subscribe({
      next: (data) => {
        const paisesOrdenados = data.sort((a, b) => 
        a.population - b.population);
        this.paises.set(paisesOrdenados);
        //this.paises.set(data);

        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al cargar los países:', err);
        this.error.set('Error al cargar los países');
      },
    });
  }
}
