import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { CardModel } from '../model/card-model';

@Injectable({
  providedIn: 'root',
})
export class CardService {
  constructor(private httpClient: HttpClient) {}
  getCards(): Observable<CardModel[]> {
    return this.httpClient.get<CardModel[]>('http://localhost:9000/api/v1/card/list').pipe(map((response) => response));
  }

  saveCard(request: any): Observable<any> {
    return this.httpClient.post<any>('http://localhost:9000/api/v1/card', request).pipe(map((response) => response));
  }

  updateCard(request: any): Observable<any>  {
    return this.httpClient.put<any>(`http://localhost:9000/api/v1/card/update/${request.id_card}`, request).pipe(map((response) => response));
  }

  deleteCard(id: number): Observable<any>  {
    return this.httpClient.delete<any>(`http://localhost:9000/api/v1/card/delete/${id}`).pipe(map((response) => response));
  }
}
