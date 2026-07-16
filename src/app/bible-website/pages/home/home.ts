import { Component, inject, signal } from '@angular/core';
import { BibleService } from '../../core/bible-service';
import { RandomVerseResponse, Translation } from '../../core/utitls/bible-utils';
import { FormsModule } from '@angular/forms';
import { SpecificVerse } from "../specific-verse/specific-verse";

@Component({
  selector: 'app-home',
  imports: [FormsModule, SpecificVerse],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private bibleService = inject(BibleService);
  randomVerse = signal<RandomVerseResponse>({
    translation: {
      identifier: '',
      name: '',
      language: '',
      language_code: '',
      license: ''
    },
    random_verse: {
      book_id: '',
      book: '',
      chapter: 0,
      verse: 0,
      text: ''
    }
  });
  traslationsList = signal<Translation[]>([]);
  verserLoaded = signal(false);

  translationIdentifier: string = 'Please select a translation  ';
  ngOnInit(): void {
    this.getRandomVerse();
    
  }

  getRandomVerse(): void {
    this.verserLoaded.set(false);
    this.bibleService.getRandomVerse().subscribe((data: RandomVerseResponse) => {
      this.randomVerse.set(data );
      console.log('Random Verse:', this.randomVerse());
      this.verserLoaded.set(true);
    });
    
  }

  getChaptersFromTranslation(): void {
    console.log('Selected Translation Identifier:', this.translationIdentifier);
  }

  getAllTranslations(): void {
    this.bibleService.getTranslations().subscribe((data: any) => {
      this.traslationsList.set(data.translations);
      console.log('All Translations:', data);
    });
}
}