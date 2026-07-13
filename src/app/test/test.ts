import { Component, Input } from '@angular/core';
import { CalcButton } from "../calc-button/calc-button";
interface EventType{
  eventimage: string;
  eventTag: string;
  eventTitle: string;
  eventDescription: string;
}
type EventInput =  {
  eventimage: string;
  eventTag: string;
  eventTitle: string;
  eventDescription: string;
}
@Component({
  selector: 'app-test',
  imports: [CalcButton],
  templateUrl: './test.html',
  styleUrl: './test.scss',
})
export class Test {
 result: string = ''; 
handleResult(result: string): void {
  this.result = result;
 }

}
