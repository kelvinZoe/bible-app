import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Test } from "./test/test";
import { Io } from "./io/io";
import { NgForOf } from "../../node_modules/@angular/common/types/_common_module-chunk";
import { CalcButton } from "./calc-button/calc-button";
import { TemplateForm } from './template-form/template-form';
import { RouterModule } from '@angular/router';
import { Header } from "./anime_website/shared/header/header";
type EventInput =  {
  eventimage: string;
  eventTag: string;
  eventTitle: string;
  eventDescription: string;
}
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterModule, Header],
})
export class App {
  message:string = '';
  ngOnInit():void{

    }

    handleMessage(omo:any): void {
      console.log('Message received:', omo);
      this.message = omo;
    }

  }
