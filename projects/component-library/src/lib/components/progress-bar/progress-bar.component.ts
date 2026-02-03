import { Component, Input, Pipe, PipeTransform } from '@angular/core';

@Component({
  selector: 'lib-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.css'],
})
export class ProgressBarComponent {
  @Input() percentage: number = 0; // Accepts percentage as a number
  @Input() value?: number;
  @Input() totalValue?: number;
  @Input() color: string = 'var(--biz-header-bg-color)'; // Default color
  @Input() height: string = '1rem'; // Default color
  @Input() showInsidePercentage: boolean = false; // Boolean to control percentage text visibility

  constructor() {}
}

@Pipe({
  name: 'numberDecimal',
})
export class NumberDecimalPipe implements PipeTransform {
  transform(value: any): unknown {
    if (typeof value === 'string') {
      value = parseFloat(value);
    }
    if (typeof value === 'number') {
      const roundedValue = Math.round(value * 1000) / 1000;
      return roundedValue % 1 === 0
        ? roundedValue.toString()
        : roundedValue.toFixed(3);
    } else {
      return value;
    }
  }
}

@Pipe({
  name: 'bg_color',
})
export class BgColor implements PipeTransform {
  transform(value: any, totalValue: any): any {
    const v1: number = parseFloat(value);
    const v2: number = parseFloat(totalValue);
    if (v1 < v2) {
      const valuePer = (v1 / v2) * 100;
      const valueColor =
        valuePer <= 60
          ? 'var(--biz-success-color)'
          : valuePer > 60 && valuePer <= 80
            ? 'var(--biz-alert-border-warning)'
            : 'var(--lib-progress-danger-dark-color)';
      return `linear-gradient(to right, ${valueColor} ${valuePer}%, var(--lib-progress-success-color) 0%)`;
    } else {
      const valuePer = (v2 / v1) * 100;
      return `linear-gradient(to right, var(--lib-progress-danger-dark-color) ${valuePer}%, var(--lib-progress-danger-light-color) 0%)`;
    }
  }
}
