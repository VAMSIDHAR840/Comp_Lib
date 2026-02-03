import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab-bar-component',
  templateUrl: './tab-bar-component.component.html',
  styleUrls: ['./tab-bar-component.component.scss'],
})
export class TabBarComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  tabbar = [
    {
      id: 'tab1',
      title: 'Tab Panel',
      content: 'This is the home tab.',
      active: true,
    },
    {
      id: 'tab2',
      title: 'Tab panel',
      content: 'This is the profile tab.',
      active: false,
    },
    {
      id: 'tab3',
      title: 'Tab Panel',
      content: 'This is the messages tab.',
      active: false,
    },
  ];
}
