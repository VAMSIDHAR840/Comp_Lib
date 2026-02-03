import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tabs-component',
  templateUrl: './tabs-component.component.html',
  styleUrls: ['./tabs-component.component.scss'],
})
export class TabsComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  tabs = [
    {
      id: 'tab1',
      title: 'Data Set',
      active: true,
    },
    {
      id: 'tab2',
      title: 'Table',
      active: false,
    },
    {
      id: 'tab3',
      title: 'Notebook',
      active: false,
    },
  ];
}
