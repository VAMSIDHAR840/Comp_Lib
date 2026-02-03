import { ChangeDetectorRef, Component, Input } from '@angular/core';

@Component({
  selector: 'lib-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css', '../../styles/styles.scss'],
})
export class SpinnerComponent {
  @Input() isShowSpinner: boolean = false;

  constructor() {}
}
