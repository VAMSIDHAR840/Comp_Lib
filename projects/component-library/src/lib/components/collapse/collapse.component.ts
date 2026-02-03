import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-collapse',
  templateUrl: './collapse.component.html',
  styleUrls: ['./collapse.component.css'],
})
export class CollapseComponent implements OnInit {
  constructor() {}
  @Input() dropDownName: string = '';
  @Input() typeOfUsage: string = '';
  @Input() dropDownData: any[] = [];
  rows = [
    { city: 'City 1', datatype: 'Datatype 1' },
    { city: 'City 2', datatype: 'Datatype 2' },
    { city: 'City 3', datatype: 'Datatype 3' },
    { city: 'City 4', datatype: 'Datatype 4' },
    { city: 'City 5', datatype: 'Datatype 5' },
  ];
  ngOnInit(): void {}
}
