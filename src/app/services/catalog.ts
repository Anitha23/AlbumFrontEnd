import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Album } from '../interface/SearchResult';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs/internal/operators/map';

@Injectable({ providedIn: 'root' })
export class CatalogService {

  private baseUrl = 'http://localhost:5052/api/Catalog'; 
  

  constructor(private http: HttpClient) { }

  search(term: string): Observable<Album[]> {
    return this.http.get<Album[]>(`${this.baseUrl}/search?term=${term}`);
  }

 

  getDetails(title: string): Observable<Album> {
    console.log(`Fetching details for album: ${title}`);
    return this.http.get<Album>(`http://localhost:5052/api/Catalog/search?term=ar`);
  }


}



