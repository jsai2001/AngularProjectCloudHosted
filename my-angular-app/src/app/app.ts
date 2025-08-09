import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { DataService } from './data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  helloMsg?: string;
  secondMsg: any;
  thirdMsg: any;

  constructor(private dataService: DataService) {}

  callHello() {
    this.dataService.getHello().subscribe(response => {
      this.helloMsg = response.message;
    });
  }

  callSecond() {
    this.dataService.getSecondData().subscribe(response => {
      this.secondMsg = response.message;
    });
  }

  callThird() {
    this.dataService.getThirdData().subscribe(response => {
      this.thirdMsg = response.message;
    });
  }
}
