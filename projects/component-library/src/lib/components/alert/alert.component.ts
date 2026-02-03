import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'lib-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.css', '../../styles/styles.scss'],
})
export class AlertComponent {
  private biz_colors: { [key: string]: string } = {
    secondary: 'var(--biz-container-border-color)',
    danger: 'var(--biz-danger-color)',
    warning: 'var(--biz-warning-color)',
    success: 'var(--biz-success-color)',
  };

  private biz_background: { [key: string]: string } = {
    secondary: 'var(--biz-card-bg)',
    danger: 'var(--alert-danger-color)',
    warning: 'var(--alert-warning-color)',
    success: 'var(--alert-success-color)',
  };
  @Input() label: string = '';
  @Input() color: string = '';

  @Output() alertClosed = new EventEmitter<void>();

  isVisible: boolean = true;

  closeAlert(): void {
    this.isVisible = false;
    this.alertClosed.emit();
  }

  getBorderStyle(): string {
    const color =
      this.biz_colors[this.color] || 'var(--biz-container-border-color)';
    return `1px solid ${color} !important`;
  }

  getTextColor(): string {
    return (
      (this.biz_colors[this.color] || 'var(--biz-container-border-color)') +
      ' !important'
    );
  }

  getBackgroundColor(): string {
    return (
      (this.biz_background[this.color] || 'var(--biz-card-bg)') + ' !important'
    );
  }
}
