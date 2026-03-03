import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CatalogService } from '../../services/catalog';
import { Album } from '../../interface/SearchResult';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.html',
  styleUrls: ['./search.css']
})
export class SearchComponent implements OnInit {

 
 
  searchTerm: string = '';
  results: Album[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  error: string = '';

  constructor(
    private service: CatalogService,
    private router: Router
  ) { }



   ngOnInit(): void {
    // 1️⃣ Initialize frontend
    this.results = [];
  }

  search(): void {

    if (!this.searchTerm.trim()) return;

    this.loading = true;
    this.error = '';

    // 2️⃣ Call backend
    this.service.search(this.searchTerm)
      .subscribe({
        next: (data) => {
          // 3️⃣ Process response
          this.results = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Error fetching data';
          this.loading = false;
        }
      });
  }

  viewDetails(album: Album): void {
    this.router.navigate(['/details', album.title]);
  }
 

  
  
}
