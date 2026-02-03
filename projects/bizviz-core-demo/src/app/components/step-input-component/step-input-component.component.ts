import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-step-input-component',
  templateUrl: './step-input-component.component.html',
  styleUrls: ['./step-input-component.component.scss'],
})
export class StepInputComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  stepInput(input: string) {
    console.log(input);
  }
}
