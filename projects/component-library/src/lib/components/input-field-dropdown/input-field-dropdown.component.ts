import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'lib-input-field-dropdown',
  templateUrl: './input-field-dropdown.component.html',
  styleUrls: ['./input-field-dropdown.component.css'],
})
export class InputFieldDropdownComponent {
  @Input() options: { value: string | number; label: string }[] = [];
  @Input() defaultValue: string | number | null = null;

  @Output() selectionChanged = new EventEmitter<{
    value: string | number;
    label: string;
  }>();

  isDropdownOpen = false;
  selectedOption: { value: string | number; label: string } | null = null;
  hoveredOption: { value: string | number; label: string } | null = null;

  ngOnInit(): void {
    if (this.defaultValue) {
      this.selectedOption =
        this.options.find(option => option.value === this.defaultValue) || null;
    }
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectOption(option: { value: string | number; label: string }): void {
    this.selectedOption = option;
    this.isDropdownOpen = false;
    this.selectionChanged.emit(option);
  }

  hoverOption(option: { value: string | number; label: string }): void {
    this.hoveredOption = option;
  }
}
