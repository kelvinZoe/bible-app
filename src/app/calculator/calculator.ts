import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MathService } from '../core/services/math-service';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator {
  num1!: number ;
  num2!: number ;
  result!: number | string ;
  operation!: string ;
  mathService = inject(MathService);
  calculate(){
    if(this.operation === 'add') {
      this.result = this.mathService.addTwoNumbers(this.num1, this.num2);
    } else if(this.operation === 'subtract') {
      this.result = this.mathService.subtractTwoNumbers(this.num1, this.num2);
    } else if(this.operation === 'multiply') {
      this.result = this.mathService.multiplyTwoNumbers(this.num1, this.num2);
    } else if(this.operation === 'divide') {
      this.result = this.mathService.divideTwoNumbers(this.num1, this.num2);
    }
    else{
      this.result = 'Please select an operation';
    }
  }
}
