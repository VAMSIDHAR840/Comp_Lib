import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'lib-filter-chips',
  templateUrl: './filter-chips.component.html',
  styleUrls: ['./filter-chips.component.css'],
})
export class FilterChipsComponent {
  @Output() removeSavedValue = new EventEmitter<string>();
  @Input() savedValues: string[] = [];
  @Input() displayedValues: string[] = [];
  @Input() extraValues: string[] = [];
  constructor() {}

  removeSaved(value: string) {
    this.removeSavedValue.emit(value);
  }
}
