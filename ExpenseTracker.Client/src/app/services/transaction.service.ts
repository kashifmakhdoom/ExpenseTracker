import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction } from '../models/transaction';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private apiUrl = 'https://localhost:7024/api/transactions';

  constructor(private http: HttpClient) {}

  // get all transactions from the api
  getAll(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/all`);
  }

  // get all transactions from the api
  getOneById(id: number): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.apiUrl}/single/${id}`);
  }

  // create a new transaction
  create(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.apiUrl}/create`, transaction);
  }

  // update a new transaction
  update(id: number, transaction: Transaction): Observable<Transaction> {
    return this.http.put<Transaction>(`${this.apiUrl}/update/${id}`, transaction);
  }

  // delete a transaction
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }
}
