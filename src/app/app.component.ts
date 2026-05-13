import { Component } from '@angular/core';
import { cricketers } from './shared/const/iplayerData';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Expedita voluptatum adipisci reiciendis eius fugit quos ullam placeat non deleniti? Ea, dolorum maxime odio sequi voluptates excepturi dicta aspernatur totam harum.';
  
  searchText: string = '';
  playersArr = cricketers
  course={
    title:'Angular Developer',
    student:1234556,
    rating:4.56885,
    price:45787,
    releaseDate:new Date(2026,1,26)
  }

 

}
