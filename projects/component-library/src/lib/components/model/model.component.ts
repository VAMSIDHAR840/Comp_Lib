import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-model',
  templateUrl: './model.component.html',
  styleUrls: ['./model.component.css'],
})
export class ModelComponent implements OnInit {
  constructor() {}
  @Input() ModelName: string = '';
  @Input() ModelMessage: string = '';

  ngOnInit(): void {}
}
