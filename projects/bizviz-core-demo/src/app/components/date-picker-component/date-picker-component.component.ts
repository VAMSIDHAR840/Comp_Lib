import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-date-picker-component',
  templateUrl: './date-picker-component.component.html',
  styleUrls: ['./date-picker-component.component.scss'],
})
export class DatePickerComponentComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  handleSingleDate(date: string): void {
    console.log('Single Date Selected:', date);
  }

  handleDateRange(range: { startDate: string; endDate: string }): void {
    console.log('Date Range Selected:', range);
  }
}
