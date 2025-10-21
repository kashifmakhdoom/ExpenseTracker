import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://localhost:7024/api/auth';
  private currentUserSubject = new BehaviorSubject<string | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const token = localStorage.getItem('_token');
    if (token) {
      this.currentUserSubject.next('user');
    }
  }

  register(credentials: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, credentials).pipe(
      tap((response) => {
        localStorage.setItem('_token', response.token);
        this.currentUserSubject.next('user');
      })
    );
  }

  login(credentials: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        localStorage.setItem('_token', response.token);
        this.currentUserSubject.next('user');
      })
    );
  }

  logout(): void {
    localStorage.removeItem('_token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('_token');
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('_token');
    return !!token;
  }
}
