import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-segment-component',
  templateUrl: './segment-component.component.html',
  styleUrls: ['./segment-component.component.scss'],
})
export class SegmentComponentComponent implements OnInit {
  selectedValue: string = 'DQ Dashboard';
  constructor() {}

  ngOnInit(): void {}
  onRadioChange(value: string) {
    this.selectedValue = value;
  }
  items: any[] = [
    { key: 'key1', value: 'DQ Dashboard', icon: 'pin' },
    { key: 'key2', value: 'Data Prep +', icon: 'more' },
    { key: 'key3', value: 'Preview', icon: 'save' },
    { key: 'key4', value: 'Publish', icon: 'add' },
  ];
}
