import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'lib-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() classNames: string = '';
  @Input() preffixIcon: string = '';
  @Input() suffixIcon: string = '';
  @Input() disabled: boolean = false;
  @Input() buttonType: 'icon' | 'text' = 'text';
  @Input() icon: string = '';
  @Input() iconColor:
    | 'primary'
    | 'secondary'
    | 'danger'
    | 'warning'
    | 'success' = 'secondary';
  @Output() onClick = new EventEmitter<void>();

  clickButton(): void {
    if (!this.disabled) {
      this.onClick.emit();
    }
  }
}
