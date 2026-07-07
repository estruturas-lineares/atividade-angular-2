import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, map, Observable, of, tap } from 'rxjs';

export interface Palestrante {
  id: string;
  nome: string;
  cargo: string;
  empresa: string;
}

@Injectable({
  providedIn: 'root',
})
export class PalestranteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/api';
  private destroyRef = inject(DestroyRef);

  buscarPalestrantes(): Observable<Palestrante[]> {
    const url = `${this.apiUrl}/palestrantes`;

    return this.http.get<Palestrante[]>(url).pipe(
      map((palestrantes) => palestrantes.filter((p) => p.empresa === 'Nubank')),
      tap((palestrantes) => console.log(palestrantes)),
      catchError(() => of([])),
      takeUntilDestroyed(this.destroyRef),
    );
  }
}
