import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  items: any[] = [
    { key: 'key1', value: 'DQ Dashboard', icon: 'pin' },
    { key: 'key2', value: 'Data Prep +', icon: 'more' },
    { key: 'key3', value: 'Preview', icon: 'save' },
    { key: 'key4', value: 'Publish', icon: 'add' },
  ];

  sizeofImage: number = 50;
  selectedValue: string = 'DQ Dashboard';

  heightM: number = 100;
  widthM: number = 200;

  usageType = 'table';
  usageType1 = 'nontable';

  accordionItems: any[] = [
    {
      id: 'collapseOne',
      header: 'Fact Order',
      expanded: true,
    },
    {
      id: 'collapseTwo',
      header: 'Another Fact Order',
      expanded: false,
    },
  ];

  accordionItems1: any[] = [
    { name: 'City 1', dataType: 'Type 1' },
    { name: 'City 2', dataType: 'Type 2' },
    { name: 'City 3', dataType: 'Type 3' },
  ];

  isShowSpinner: boolean = false;

  // Example usage: Show spinner while loading data
  loadData() {
    this.isShowSpinner = true;

    setTimeout(() => {
      // Simulate data load
      this.isShowSpinner = false;
    }, 3000);
  }
}
