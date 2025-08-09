import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { DataService } from './data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf], // ✅ needed for *ngIf
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  helloMsg?: string;
  secondMsg?: any;
  thirdMsg?: any;

  constructor(private dataService: DataService) {}

  callHello() {
    this.dataService.getHello().subscribe(res => {
      this.helloMsg = res.message;
    });
  }

  callSecond() {
    this.dataService.getSecondData().subscribe(res => {
      this.secondMsg = res.message;
    });
  }

  callThird() {
    this.dataService.getThirdData().subscribe(res => {
      this.thirdMsg = res.message;
    });
  }
}
