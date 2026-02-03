import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-chip',
  templateUrl: './chip.component.html',
  styleUrls: ['./chip.component.css'],
})
export class ChipComponent implements OnInit {
  constructor() {}
  private biz_colors: { [key: string]: string } = {
    primary: 'var(--biz-primary-color)',
    secondary: 'var(--biz-secondary-color)',
    danger: 'var(--biz-danger-color)',
    warning: 'var(--biz-warning-color)',
    success: 'var(--biz-success-color)',
  };
  @Input() chipValue: string = 'primary';
  @Input() chipColor = '';
  ngOnInit(): void {}

  getBorderStyle(): string {
    const color = this.biz_colors[this.chipColor] || 'var(--biz-default-color)';
    return `2px solid ${color}`;
  }

  getTextColor(): string {
    return this.biz_colors[this.chipColor] || 'var(--biz-default-color)';
  }
}
