import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-inputfield-dropdown-component',
  templateUrl: './inputfield-dropdown-component.component.html',
  styleUrls: ['./inputfield-dropdown-component.component.scss'],
})
export class InputfieldDropdownComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  dropdownOptions = [
    { value: 1, label: 'One' },
    { value: 2, label: 'Two' },
    { value: 3, label: 'Three' },
  ];
  selectedValue: number = 2;

  onOptionSelected(option: { value: string | number; label: string }): void {
    console.log('Selected Option:', option);
    // Process the selected option as needed
  }
}
