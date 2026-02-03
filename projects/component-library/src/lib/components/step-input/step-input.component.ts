import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'lib-step-input',
  templateUrl: './step-input.component.html',
  styleUrls: ['./step-input.component.css'],
})
export class StepInputComponent implements OnInit {
  @Input() border: boolean = false;
  @Input() initialvalue: number = 0;
  @Input() minValue: number = 0;
  @Input() maxValue: number = 10;
  @Input() stepValue: number = 1;
  @Input() icon: 'plusMinus' | 'arrowIcon' = 'arrowIcon';
  @Output() inputnumber = new EventEmitter();
  hovered: boolean = false;
  stepNumber: number = this.initialvalue;
  leftIcon: string = '';
  rightIcon: string = '';
  iconMap = {
    plusMinus: { left: 'minus', right: 'add' },
    arrowIcon: { left: 'arrow_left', right: 'arrow_forward' },
  };
  constructor() {}

  ngOnInit(): void {
    this.iconState(this.icon);
  }

  iconState(iconstate: 'plusMinus' | 'arrowIcon') {
    this.leftIcon = this.iconMap[iconstate].left;
    this.rightIcon = this.iconMap[iconstate].right;
  }
  decrement() {
    const inputElement = <HTMLInputElement>event?.target;
    if (this.stepNumber <= this.maxValue && this.stepNumber > this.minValue) {
      this.stepNumber--;
      inputElement.value = String(this.stepNumber);
      this.inputnumber.emit(inputElement.value);
    }
  }
  increment() {
    const inputElement = <HTMLInputElement>event?.target;
    if (this.stepNumber < this.maxValue && this.stepNumber >= this.minValue) {
      this.stepNumber++;
      inputElement.value = String(this.stepNumber);
      this.inputnumber.emit(inputElement.value);
    }
  }
  onInput(event: Event): void {
    const inputElement = <HTMLInputElement>event.target;
    const inputValue = parseInt(inputElement.value, 10);
    if (!isNaN(inputValue)) {
      this.stepNumber = Math.max(
        this.minValue,
        Math.min(this.maxValue, inputValue)
      );
    } else {
      this.stepNumber = this.minValue;
    }
    inputElement.value = String(this.stepNumber);
    this.inputnumber.emit(inputElement.value);
  }
}
