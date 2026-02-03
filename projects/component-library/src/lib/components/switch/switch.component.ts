import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'lib-switch',
  templateUrl: './switch.component.html',
  styleUrls: ['./switch.component.css'],
})
export class SwitchComponent implements OnInit {
  @Input() options: string[] = [];
  @Input() selectedOption: string = '';
  @Output() selectionChange = new EventEmitter<string>();

  constructor() {}

  ngOnInit(): void {}
  selectOption(option: string) {
    if (this.selectedOption !== option) {
      this.selectedOption = option;
      this.selectionChange.emit(option);
    }
  }
}
