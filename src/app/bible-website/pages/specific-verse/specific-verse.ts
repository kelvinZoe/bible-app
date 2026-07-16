import { Component, inject, signal } from '@angular/core';
import { DropdownConfig, Select } from "../../shared/select/select";
import { BibleService } from '../../core/bible-service';
import { Translation } from '../../core/utitls/bible-utils';

@Component({
  selector: 'app-specific-verse',
  imports: [Select],
  templateUrl: './specific-verse.html',
  styleUrl: './specific-verse.scss',
})
export class SpecificVerse {
  translationNotSelected:boolean = true;
  bookNotSelected:boolean= true;
  chapterNotSected:boolean =true;
  private bibleService = inject(BibleService)
  translations= signal<DropdownConfig[]>([])
  books = signal<DropdownConfig[]>([])

  ngOnInit(){
    this.getAllTranslations()
  }

  getAllTranslations(){
    this.bibleService.getTranslations().subscribe(
      {
        next:(data:any)=>{
       this.translations().push(data.translations.map((translation:any)=>{
            return {id:translation.identifier, name: translation.name, tracker:'translation'}
          })
        )
        },
        error:(err)=>{
          console.log(err)
        }
      }
    )
  }

  handleSelectedOption(event:any){
    if(event.tracker == 'translation'){
      this.translationNotSelected =false;
      this.getAllBooksInATranslation(event.id)
    }
  }

  getAllBooksInATranslation(translation:string){
     this.bibleService.getBooksInATranslation(translation).subscribe(
      {
        next:(data:any)=>{
          console.log('books gotten',data)
       this.books().push(data.books.map((book:any)=>{
            return {id:book.id, name: book.name, tracker:'book'}
          })
        )
        },
        error:(err)=>{
          console.log(err)
        }
      }
     )
  }
}
