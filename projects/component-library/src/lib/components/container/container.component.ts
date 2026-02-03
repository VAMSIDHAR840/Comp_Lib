import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.css'],
})
export class ContainerComponent implements OnInit {
  @Input('title') title: string = '';
  constructor() {}

  ngOnInit(): void {}
}
