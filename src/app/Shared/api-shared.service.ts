import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiSharedService {

  private baseUrl = 'http://localhost:1337/api';

  constructor(private http: HttpClient) {}

  // ARTICLES
  getArticles(): Observable<any> {
    return this.http.get(`${this.baseUrl}/articles?populate=*`);
  }

  updateArticle(article: any): Observable<any> {
    debugger
    const payload = { data: article };
    return this.http.put(`${this.baseUrl}/articles/${article.id}`, payload);
  }

  deleteArticle(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/articles/${id}`);
  }

  // PRODUCTS
  getProducts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/products?populate=*`);
  }

  // USER REGISTRATION
  registerUser(user: { userName: string, Email: string, Password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/local/registrations`, user);
  }
    createProduct(productData: any): Observable<any> {
    const payload = { data: productData };
    return this.http.post(`${this.baseUrl}/products`, payload);
  }

  updateProduct(id: number, productData: any): Observable<any> {
    const payload = { data: productData };
    return this.http.put(`${this.baseUrl}/products/${id}`, payload);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/products/${id}`);
  }
}
