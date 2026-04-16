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

  countIncrement(){
    this.count += 1;
  }

  countDecrement(){
    if (this.count > 0){
      this.count -= 1;
    }
  }

  countReset(){
    if (this.count > 0){
      this.count = 0;
    }
  }
}