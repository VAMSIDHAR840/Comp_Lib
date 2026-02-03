import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-dropdown-button',
  templateUrl: './dropdown-button.component.html',
  styleUrls: [
    './dropdown-button.component.css',
    '../button/button.component.scss',
  ],
})
export class DropdownButtonComponent implements OnInit {
  @Input() classNames: string = '';

  constructor() {}

  ngOnInit(): void {}
}
