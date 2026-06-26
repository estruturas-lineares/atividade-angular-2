import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Palestrante {
  id: string;
  nome: string;
  cargo: string;
}

@Injectable({
  providedIn: 'root',
})
export class PalestranteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/api';

  buscarPalestrantes(): Observable<Palestrante[]> {
    const url = `${this.apiUrl}/palestrantes`;
    return this.http.get<Palestrante[]>(url);
  }
}
