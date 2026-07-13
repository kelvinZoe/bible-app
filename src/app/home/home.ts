import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Box } from "../box/box";
import { MockService } from '../core/services/mock-service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-home',
  imports: [ CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home {
  mockService = inject(MockService);
  response: any[]=[];

  ngOnInit() {
   this.mockService.getAllPosts().subscribe( {
    next:(response) =>{
      console.log(response);
      this.response = response;
    }
   });
  }


}
