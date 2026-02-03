import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-model',
  templateUrl: './model.component.html',
  styleUrls: ['./model.component.scss'],
})
export class ModelComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  model: string = 'vector';
  model1: string = 'widgets';
  message: string = 'Connector Saved Successful.';
  message1: string = 'Create Dateset';
}
