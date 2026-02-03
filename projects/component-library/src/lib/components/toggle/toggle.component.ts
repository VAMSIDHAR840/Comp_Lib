import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'lib-toggle-button',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.css'],
})
export class ToggleComponent {
  @Input() id: string = 'toggleButton'; // ID for the input
  @Input() checked: boolean = false; // Initial state of the toggle button
  @Input() disabled: boolean = false; // Whether the toggle button is disabled
  @Output() onToggle = new EventEmitter<boolean>(); // Emits the current state when toggled

  toggleButton(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.onToggle.emit(target.checked);
  }
}
