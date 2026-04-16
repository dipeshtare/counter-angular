import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgClass } from "../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  count:number = 0;

  handleCounter(operation:string){
    if (operation == 'plus'){
      this.count += 1;
    }
    else if(operation == 'minus'){
      //Validation: The counter shall not go below 0 while doing decrement
      if (this.count > 0){
        this.count -= 1;
      }
    }
    else{
      this.count = 0;
    }
  }
}