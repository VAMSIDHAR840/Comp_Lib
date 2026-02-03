import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-filter-button-component',
  templateUrl: './filter-button-component.component.html',
  styleUrls: ['./filter-button-component.component.scss'],
})
export class FilterButtonComponentComponent implements OnInit {
  constructor() {}
  Data: string[] = [
    'Value 1',
    'Value 2',
    'Value 3',
    'Value 4',
    'Value 5',
    'Value 6',
    'Value 7',
  ];
  ngOnInit(): void {}
  filters(filters: string[]) {
    console.log('Filters selected:', filters);
  }
}
