import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-breadcrumb-component',
  templateUrl: './breadcrumb-component.component.html',
  styleUrls: ['./breadcrumb-component.component.scss'],
})
export class BreadcrumbComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  breadcrumbsForPage1 = [
    { label: 'Datacenter', url: '/', isActive: false },
    { label: 'Setup Data Connector', url: '/section', isActive: false },
    { label: 'Setup Data Connector', isActive: true },
  ];

  breadcrumbsForPage2 = [
    { label: 'Datacenter', url: '/', isActive: false },
    { label: 'Setup Data Connector', url: '/section', isActive: false },
    { label: 'Setup Data Connector', isActive: true },
  ];

  breadcrumbsForPage3 = [
    { label: 'Datacenter', url: '/', isActive: false },
    { label: 'Setup Data Connector', url: '/section', isActive: false },
    { label: 'Setup Data Connector', isActive: true },
  ];
}
