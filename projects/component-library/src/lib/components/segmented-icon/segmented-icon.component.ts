import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
@Component({
  selector: 'lib-segmented-icon',
  templateUrl: './segmented-icon.component.html',
  styleUrls: ['./segmented-icon.component.css'],
})
export class SegmentedIconComponent implements OnInit {
  constructor() {}

  @Input() columnValues: any[] = [];
  @Output() selectedValue = new EventEmitter<string>();

  ngOnInit(): void {}

  onRadioChange(value: string) {
    this.selectedValue.emit(value);
  }
}
