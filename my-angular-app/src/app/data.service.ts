import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl1 = 'http://localhost:3000/api/hello';
  private apiUrl2 = 'http://localhost:3000/api/hi';
  private apiUrl3 = 'http://localhost:3000/api/great';

  constructor(private http: HttpClient) {}

  getHello(): Observable<{ message: string }> {
    return this.http.get<{ message: string }>(this.apiUrl1);
  }

  getSecondData(): Observable<any> {
    return this.http.get<any>(this.apiUrl2);
  }

  getThirdData(): Observable<any> {
    return this.http.get<any>(this.apiUrl3);
  }
}
