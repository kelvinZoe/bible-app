import { Component, inject, OnInit, signal } from '@angular/core';
import { AnimeService } from '../../core/services/anime-service';

@Component({
  selector: 'app-animes',
  imports: [],
  templateUrl: './animes.html',
  styleUrl: './animes.scss',
})
export class Animes implements OnInit {

  animeService = inject(AnimeService);
  animeList = signal<any[]>([]);
  isLoading = signal(true);


  ngOnInit(): void {
    this.getAllAnime();
  }

  getAllAnime(): void {
    this.isLoading.set(true);

    this.animeService.getAllAnime().subscribe((data: any) =>{
      
        this.animeList.set(data.data);
      
      this.isLoading.set(false);
    })
      
      
      
    //   {
    //   next: (response: any) => {
    //     this.animeList.set(response.data ?? []);
    //     this.isLoading.set(false);
    //   },
    //   error: (error: unknown) => {
    //     console.error('Could not load anime:', error);
    //     this.isLoading.set(false);
    //   },
    // });
  }
  
}
