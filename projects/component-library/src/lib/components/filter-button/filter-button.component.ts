import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'lib-filter-button',
  templateUrl: './filter-button.component.html',
  styleUrls: ['./filter-button.component.css'],
})
export class FilterButtonComponent {
  constructor() {}

  @Input() dynamicData: string[] = [];
  @Output() selectedfilters = new EventEmitter();
  savedValues: string[] = [];
  checkedItems: Set<string> = new Set();
  showCheckboxSection: boolean = false;
  displayedValues: string[] = [];
  extraValues: string[] = [];
  filteredData: string[] = [...this.dynamicData];

  toggleCheckboxSection(): void {
    this.showCheckboxSection = !this.showCheckboxSection;
    this.filteredData = [...this.dynamicData];
  }

  onCheckboxChange(event: Event, value: string): void {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.checkedItems.add(value);
    } else {
      this.checkedItems.delete(value);
    }
  }

  saveSelection(): void {
    this.savedValues = Array.from(this.checkedItems);
    this.updateDisplayedValues();
  }

  clearAll(): void {
    this.checkedItems.clear();
    this.savedValues = [];
    this.displayedValues = [];
    this.extraValues = [];
    const checkboxes = document.querySelectorAll(
      '.filter-section input[type="checkbox"]'
    );
    checkboxes.forEach(checkbox => {
      (checkbox as HTMLInputElement).checked = false;
    });
    this.selectedfilters.emit(this.savedValues);
  }

  removeSavedValue(value: string): void {
    this.savedValues = this.savedValues.filter(v => v !== value);
    this.checkedItems.delete(value);
    this.updateDisplayedValues();
  }

  private updateDisplayedValues(): void {
    const MAX_DISPLAY = 4;
    this.displayedValues = this.savedValues.slice(0, MAX_DISPLAY);
    this.extraValues = this.savedValues.slice(MAX_DISPLAY);
    this.selectedfilters.emit(this.savedValues);
  }
  onSearch(query: string): void {
    const searchQuery = query.toLowerCase().trim();
    this.filteredData = this.dynamicData.filter(item =>
      item.toLowerCase().includes(searchQuery)
    );
  }
}
