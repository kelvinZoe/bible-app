import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RandomVerseResponse, Translation } from './utitls/bible-utils';

@Injectable({
  providedIn: 'root',
})
export class BibleService {
  private http = inject(HttpClient);
  baseUrl = 'https://bible-api.com'

  getRandomVerse() {
    return this.http.get<RandomVerseResponse>(`${this.baseUrl}/data/web/random`);
  }

  getTranslations(){
    return this.http.get(`${this.baseUrl}/data`);
  }

  getBooksInATranslation(translation:string){
    return this.http.get(`${this.baseUrl}/data/${translation}`)
  }
}
