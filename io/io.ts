import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-io',
  imports: [],
  templateUrl: './io.html',
  styleUrl: './io.scss',
})
export class Io {
@Input() text:string = "Hello There";
@Input() title:string = "Change Title";
@Input() desc:string = "Change Description";
@Input() date:string = "change date";
@Input() views:number= 0;
}
