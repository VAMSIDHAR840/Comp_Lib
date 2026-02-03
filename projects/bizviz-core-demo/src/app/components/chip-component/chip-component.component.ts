import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-chip-component',
  templateUrl: './chip-component.component.html',
  styleUrls: ['./chip-component.component.scss'],
})
export class ChipComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  chipColor1 = 'primary';
  chipColor2 = 'secondary';
  chipColor3 = 'success';
  chipColor4 = 'danger';
  chipColor5 = 'warning';
  chipValue1 = 'Primary';
  chipValue2 = 'Secondary';
  chipValue3 = 'Success';
  chipValue4 = 'Danger';
  chipValue5 = 'Warning';
}
