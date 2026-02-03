import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  Pipe,
  PipeTransform,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'lib-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
})
export class TableComponent implements OnInit, OnChanges {
  @Input() tableColumns: any[] = [];
  @Input() _tableData: any[] = [];
  @Input() expandRow: boolean = false;
  @Input() selectable: boolean = false;
  @Input() hideHeader: boolean = false;
  @Input() hidePaginator: boolean = false;
  @Input() selectedRow: any = null;
  @Input() navigateToRowId: any = null;
  @Input() set tableData(data: any[]) {
    if (this.hidePaginator) {
      data = data.map((d, i) => ({ ...d, _id: i }));
      this._tableData = data;
      this.paginatedData = data;
    } else {
      if (data?.length) {
        data = data.map((d, i) => ({ ...d, _id: i }));
        this._tableData = data;
        this.updatePagination();
        // Auto-navigate to specific row if provided
        if (this.navigateToRowId) {
          this.navigateToRow(this.navigateToRowId);
          this.navigateToRowId = null; // Reset after navigation
        }
      } else {
        this._tableData = [];
        this.totalPages = 1;
        this.currentPage = 1;
        this.paginatedData = [];
        this.startPage = 1;
        this.endPage = 1;
      }
    }
  }
  @Input() selectRow: boolean = false;
  @Input() classNames: string = 'row-table';
  @Input() loader: boolean = false;
  @Input() tableHover: boolean = true;
  @Output() rowAction: EventEmitter<any> = new EventEmitter(); // Emit actions like "pin"
  @Output() columnSelected: EventEmitter<any> = new EventEmitter();
  public paginatedData: any[] = [];
  public currentPage: number = 1;
  private itemsPerPage: number = 10;
  public totalPages: number = 1;
  private startPage: number = 1;
  private endPage: number = 1;
  public selectedRows: any[] = []; // Store selected rows
  public expandedRow: any = null;
  public selectedColumn: any = null;

  constructor() {}
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['navigateToRowId']) {
      this.navigateToRow(this.navigateToRowId);
      this.navigateToRowId = null;
    }
  }

  ngOnInit(): void {}

  toggleExpandRow(row: any): void {
    this.expandedRow = this.expandedRow === row ? null : row; // Toggle expansion
    if (this.expandedRow) {
      this.rowAction.emit({
        selectedRow: row,
        action: 'expandedRow',
      });
    } else {
      this.rowAction.emit({
        selectedRow: null,
        action: 'collapseRow',
      });
    }
  }

  isObject(value: any): boolean {
    return value !== null && typeof value === 'object';
  }
  toggleSelection(row: any, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      // Add the row to selectedRows if checked
      this.selectedRows.push(row);
    } else {
      // Remove the row from selectedRows if unchecked
      this.selectedRows = this.selectedRows.filter(r => r !== row);
    }
    this.rowAction.emit({
      selectedRows: this.selectedRows,
      selectedRow: row,
      action: 'selectedRow',
    });
  }

  clickRow(row: any): void {
    // this.selectedRow = this.selectedRow === row ? null : row;
    this.selectedRow = row;
    this.rowAction.emit({
      selectedRow: row,
      action: 'clickRow',
    });
  }

  onRowDoubleClick(row: any) {
    this.rowAction.emit({
      selectedRow: row,
      action: 'dbClickRow',
    });
  }

  toggleSelectAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      // Select all rows
      this.selectedRows = [...this._tableData];
    } else {
      // Deselect all rows
      this.selectedRows = [];
    }
    this.rowAction.emit({
      selectedRows: this.selectedRows,
      action: 'selectedAll',
    });
  }

  action(row: any, action: any): void {
    this.rowAction.emit({ row, action }); // Emit actions like pin
  }
  selectColumn(column: any): void {
    this.selectedColumn = column;
    this.columnSelected.emit(column); // Emit selected column
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this._tableData.length / this.itemsPerPage);
    if (this.totalPages < this.currentPage) {
      this.currentPage = 1;
    }
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedData = this._tableData.slice(startIndex, endIndex);
    this.adjustPagination();
  }

  // Add this method to your TableComponent class
  navigateToRow(targetRow: any): void {
    if (!targetRow || !this._tableData || this._tableData.length === 0) {
      console.warn('Invalid target row or no data available');
      return;
    }

    // Find the index of the target row in the full data array
    const rowIndex = this._tableData.findIndex(
      row =>
        row._id === targetRow._id ||
        row.id === targetRow.id ||
        JSON.stringify(row) === JSON.stringify(targetRow)
    );

    if (rowIndex === -1) {
      console.warn('Target row not found in table data');
      return;
    }

    // Calculate which page contains this row
    const targetPage = Math.floor(rowIndex / this.itemsPerPage) + 1;

    // Set the current page and update pagination
    this.currentPage = targetPage;
    this.updatePagination();
    targetRow._id = targetRow.id;
    this.selectedRow = targetRow;
    console.log(this.paginatedData);
    console.log(this.selectRow);
    // this.selectRow = true;
    // Optionally, emit an event to notify parent component
    this.rowAction.emit({
      selectedRow: targetRow,
      action: 'clickRow',
      // page: targetPage,
      // rowIndex: rowIndex,
    });
  }

  adjustPagination(): void {
    if (this.totalPages <= 5) {
      this.startPage = 1;
      this.endPage = this.totalPages;
    } else {
      if (this.currentPage <= 3) {
        this.startPage = 1;
        this.endPage = 5;
      } else if (this.currentPage + 2 >= this.totalPages) {
        this.startPage = this.totalPages - 4;
        this.endPage = this.totalPages;
      } else {
        this.startPage = this.currentPage - 2;
        this.endPage = this.currentPage + 2;
      }
    }
  }

  get pages(): number[] {
    return Array.from(
      { length: this.endPage - this.startPage + 1 },
      (_, i) => this.startPage + i
    );
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }
}

@Pipe({
  name: 'tableValue',
})
export class TableValuePipe implements PipeTransform {
  transform(value: any, propertyPath: string): any {
    if (!value || !propertyPath) return null;
    let columnValue = propertyPath
      .split('.')
      .reduce((acc, key) => acc?.[key], value);
    return columnValue;
  }
}
