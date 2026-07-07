import { Component, inject, signal } from '@angular/core';
import { Palestrante, PalestranteService } from '../palestrante-service';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

@Component({
  selector: 'app-palestrantes-page',
  imports: [],
  templateUrl: './palestrantes-page.html',
  styleUrl: './palestrantes-page.css',
})
export class PalestrantesPage {
  private palestrantesService = inject(PalestranteService);

  palestrantes = signal<Palestrante[] | null>(null);

  ngOnInit() {
    this.palestrantesService.buscarPalestrantes().subscribe({
      next: (data) => this.palestrantes.set(data),
      error: () => this.palestrantes.set([]),
    });
  }
}
