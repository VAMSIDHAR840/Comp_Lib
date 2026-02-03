import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
type ConnectorItem = {
  name: string;
  type: string;
  icon: string;
  [key: string]: string | number | boolean;
};
@Component({
  selector: 'lib-connector-list',
  templateUrl: './connector-list.component.html',
  styleUrls: ['./connector-list.component.css'],
})
export class ConnectorListComponent implements OnInit {
  @Input() listItems: Array<{ name: string; type?: string; icon?: string }> =
    [];
  @Input() isDatastore: boolean = false;
  @Input() defaultItem: ConnectorItem | null = null;
  @Output() iconClicked = new EventEmitter<{ item: any; icon: string }>();
  @Output() moreClicked = new EventEmitter<{ item: any; icon: string }>();
  @Output() onDataClick = new EventEmitter<any>();
  selectedItem: any = null;
  hoveredIndex: number | null = null;
  iconColor: string = 'secondary';

  constructor() {}

  ngOnInit(): void {
    if (this.defaultItem) {
      this.selectedItem = this.defaultItem;
    }
  }
  onClick(icon: string, item: any) {
    this.iconClicked.emit({ item, icon });
  }

  moreClick(icon: string, item: any) {
    this.moreClicked.emit({ item, icon });
  }

  handleDataClick(item: any) {
    // Renamed method
    this.selectedItem = item;
    this.onDataClick.emit(item);
  }
  isItemSelected(item: any): boolean {
    if (!this.selectedItem) {
      return false;
    }
    const baseComparison =
      this.selectedItem.name === item.name &&
      this.selectedItem.type === item.type &&
      this.selectedItem.icon === item.icon;

    // Check for dataSourceID if it exists
    if ('dataSourceID' in this.selectedItem && 'dataSourceID' in item) {
      return (
        baseComparison && this.selectedItem.dataSourceID === item.dataSourceID
      );
    }

    return baseComparison;
  }
}
