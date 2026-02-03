import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tob-bar-component',
  templateUrl: './tob-bar-component.component.html',
  styleUrls: ['./tob-bar-component.component.scss'],
})
export class TobBarComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  filteredResults: any[] = []; // Store filtered results

  data = {
    data: [
      {
        keys: {
          spacekey: 1627,
          datasourceID: 'Churn_data_cdr_reported_chargingkey',
        },
        Reference_ID: 'Churn_data_cdr_reported_chargingkey',
        Asset_Name: 'reported_chargingkey',
        Asset_Type: 'Attribute',
        User_id: 19197245,
      },
      {
        keys: {
          spacekey: 1627,
          datasourceID: 'Churn_data_cdr_reported_uploadvolume',
        },
        Reference_ID: 'Churn_data_cdr_reported_uploadvolume',
        Asset_Name: 'reported_uploadvolume',
        Asset_Type: 'Attribute',
      },
      {
        keys: {
          spacekey: 1627,
          Icon_Name: 'dataset',
          datasourceID: '3333333212',
        },
        Reference_ID: 'Churn_data_cdr_reported_uploadvolume',
        Asset_Name: 'dataset_123',
        Asset_Type: 'Dataset',
      },
      {
        keys: {
          spacekey: 1156,
          Icon_Name: 'designer',
          id: 'dash_123_15411984131',
        },
        Reference_ID: 'dash_123_15411984131',
        Asset_Name: 'dash_123',
        Asset_Type: 'Dashboard',
        User_id: 48035324664,
      },
      {
        keys: {
          spacekey: 5231,
          Icon_Name: 'datasheet',
          id: '36666766433',
        },
        Reference_ID: '36666766433',
        Asset_Name: 'teatasf',
        Asset_Type: 'Datasheet',
      },
      {
        keys: {
          spacekey: 5231,
          Connector_Type: 'mysql',
          datasourceID: '125535929',
        },
        Reference_ID: '125535929',
        Asset_Name: 'MongoDB Data Connector April18',
        Asset_Type: 'Data Connector',
      },
      {
        keys: {
          spacekey: 5231,
          Icon_Name: 'sandbox',
          id: '3106114692',
        },
        Reference_ID: '3106114692',
        Asset_Name: 'test4.csv',
        Asset_Type: 'Sandbox',
      },
      {
        keys: {
          spacekey: 5231,
          datasourceId: '847532894',
          Icon_Name: 'datastore',
          id: '3089527662',
        },
        Reference_ID: '847532894_3089527662',
        Asset_Name: 'test_clickhouse_nonssl',
        Asset_Type: 'Datastore',
      },
      {
        keys: {
          spacekey: 1627,
          datasourceID: 'Churn_data_cdr_reported_downloadvolume',
        },
        Reference_ID: 'Churn_data_cdr_reported_downloadvolume',
        Asset_Name: 'reported_downloadvolume',
        Asset_Type: 'Attribute',
      },
      {
        keys: {
          spacekey: 5231,
          id: '7332427845',
        },
        Reference_ID: '7332427845',
        Asset_Name: 'RespWidget',
        Asset_Type: 'Widget',
      },
    ],
    success: true,
  };

  handleSearch(value: string) {
    console.log('Search value from child:', value);

    if (value) {
      this.filteredResults = this.data.data.filter(item =>
        item.Asset_Name.toLowerCase().includes(value.toLowerCase())
      );
    } else {
      this.filteredResults = []; // Clear results if input is empty
    }
  }
}
