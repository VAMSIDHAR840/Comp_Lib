import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-switch-component',
  templateUrl: './switch-component.component.html',
  styleUrls: ['./switch-component.component.scss'],
})
export class SwitchComponentComponent implements OnInit {
  options: Array<string> = ['Dataset', 'Tables', 'Something-else'];
  selectedOption: string = 'Dataset';
  constructor() {}

  ngOnInit(): void {}

  onSelectionChange(selectedOption: string) {
    // console.log('Selected option:', selectedOption);
  }
}
