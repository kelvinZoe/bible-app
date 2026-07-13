import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tap, timeout } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AnimeService {

  private http = inject(HttpClient);

  getAllAnime(): any {
    return this.http.get('https://api.jikan.moe/v4/anime')
  }

  getAnimeById(id: number): any {
    return this.http.get(`https://api.jikan.moe/v4/anime/${id}/full`);
  }
}
