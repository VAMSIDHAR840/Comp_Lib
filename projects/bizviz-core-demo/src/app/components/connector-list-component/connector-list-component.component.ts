import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-connector-list-component',
  templateUrl: './connector-list-component.component.html',
  styleUrls: ['./connector-list-component.component.scss'],
})
export class ConnectorListComponentComponent implements OnInit {
  listItems = [
    {
      name: 'IE-107',
      type: 'mySQL',
      icon: 'connector',
      dataSourceDB: '@ENV.STG_MYSQL_DATABASE',
      dataSourceID: 46023565131,
    },
    {
      name: 'IE-108',
      type: 'Datasheet',
      icon: 'connector',
      dataSourceDB: '@ENV.STG_MYSQL_DATABASE',
      dataSourceID: 46023565132,
    },
    {
      name: 'IE-109',
      type: 'Datasheet',
      icon: 'connector',
      dataSourceDB: '@ENV.STG_MYSQL_DATABASE',
      dataSourceID: 46023565133,
    },
    {
      name: 'IE-110',
      type: 'SQLite',
      icon: 'connector',
      dataSourceDB: '@ENV.STG_MYSQL_DATABASE',
      dataSourceID: 46023565134,
    },
  ];
  def = {
    name: 'IE-109',
    type: 'Datasheet',
    icon: 'connector',
    dataSourceDB: '@ENV.STG_MYSQL_DATABASE',
    dataSourceID: 46023565133,
  };
  // listItems = [
  //   { name: 'IE-107', type: 'mySQL',icon: 'group' },
  //   { name: 'IE-108', type: 'Datasheet',icon: 'group' },
  //   { name: 'IE-109', type: 'Datasheet',icon: 'group' },
  //   { name: 'IE-110', type: 'SQLite',icon: 'group'},
  // ];
  isDatastore: boolean = false;

  constructor() {}

  ngOnInit(): void {}
  handleIconClick(event: any) {
    console.log('test2');
  }
  handleDataClick(event: any) {
    console.log('test1');
  }
}
