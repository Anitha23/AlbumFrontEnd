import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CatalogService }  from '../../services/catalog';
import { Album } from '../../interface/SearchResult';


@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.html'
})


export class Details {

     
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private albumService = inject(CatalogService);

  album?: Album;
  loading = true;

           constructor() {
    const title = this.route.snapshot.paramMap.get('title');

    if (title) {
      this.albumService.getDetails(title)
        .subscribe(data => {
          console.log('getting album details:', data);
          console.log('Album details:', data);
          this.album = data;
          this.loading = false;
        });
    }
  }
   

  goBack(): void {
    this.router.navigate(['/']);
  }

  
}
