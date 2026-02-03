import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-loader-component',
  templateUrl: './loader-component.component.html',
  styleUrls: ['./loader-component.component.css'],
})
export class LoaderComponentComponent implements OnInit {
  constructor() {}

  @Input() spinSize: number = 72;

  ngOnInit(): void {}
}
