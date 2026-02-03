import {
  Component,
  OnInit,
  Pipe,
  PipeTransform,
  TemplateRef,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-table-component',
  templateUrl: './table-component.component.html',
  styleUrls: ['./table-component.component.scss'],
})
export class TableComponentComponent {
  @ViewChild('nameTemplate') nameTemplate!: TemplateRef<any>;
  @ViewChild('recentRunsTemplate') recentRunsTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate') actionsTemplate!: TemplateRef<any>;

  tableColumns: any[] = [];
  tableData = [
    {
      data: { name: 's3_writer' },
      status: 'Successful',
      type: '🔧',
      createdBy: 'Chetan',
      recentRuns: ['success', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
    {
      data: { name: 'db_reader' },
      status: 'Failed',
      type: '📚',
      createdBy: 'Anjali',
      recentRuns: ['failure', 'failure', 'pending', 'success'],
    },
  ];
  expandRow: boolean = true;
  selectable: boolean = true;
  selectRow: boolean = true;
  tableHover: boolean = true;
  hideHeader: boolean = false;
  selectedColumn: string | null | undefined;

  rowColumn: 'row-table' | 'column-table' = 'column-table';
  ngAfterViewInit() {
    this.tableColumns = [
      {
        columnDef: 'data.name',
        header: 'Name',
        template: this.nameTemplate,
        icon: 'arrow_down',
      },
      { columnDef: 'status', header: 'Status', icon: 'arrow_down' },
      { columnDef: 'type', header: 'Type', icon: 'arrow_down' },
      { columnDef: 'createdBy', header: 'Created By', icon: 'arrow_down' },
      {
        columnDef: 'recentRuns',
        header: 'Recent Runs',
        template: this.recentRunsTemplate,
        icon: 'arrow_down',
      },
      {
        columnDef: 'actions',
        header: 'Actions',
        template: this.actionsTemplate,
        icon: 'arrow_down',
      },
    ];
  }

  onRowAction(event: any) {
    console.log(event);
  }
  onColumnSelected(column: any) {
    console.log('Selected Column:', column);
  }

  onActivate(row: any) {
    console.log('Activate:', row);
  }

  onDelete(row: any) {
    console.log('Delete:', row);
  }
}
