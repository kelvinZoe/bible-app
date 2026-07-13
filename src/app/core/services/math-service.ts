import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MathService {
  /**
   * A FUNCTION THAT ADDS TWO NUMBERS AND RETURNS THE RESULT
   * @param a - The first number to add
   * @param b - The second number to add
   * @returns The sum of the two numbers
   */
  addTwoNumbers(a: number, b: number): number {
    return a + b;
  }

  subtractTwoNumbers(a: number, b: number): number {
    return a - b;
  }

  multiplyTwoNumbers(a: number, b: number): number {
    return a * b;
  }

  divideTwoNumbers(a: number, b: number): number {
    if (b === 0) {
      throw new Error('Division by zero is not allowed.');
    }
    return a / b;
  }
}
