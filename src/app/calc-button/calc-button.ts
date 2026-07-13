import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-calc-button',
  imports: [],
  templateUrl: './calc-button.html',
  styleUrl: './calc-button.scss',
})
export class CalcButton {
  @Input() fnum:number = 0;
 @Output() calculate = new EventEmitter<string>();

  sayHello():void{
    // this.calculate.emit(this.fnum%2 == 0 ? 'The number is even!' : 'The number is odd!');
  if(this.fnum%2 == 0){
    this.calculate.emit('The number is even!');
  
  } else {
    this.calculate.emit('The number is odd!');  
  }
}
}
