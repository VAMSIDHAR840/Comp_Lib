import {
  Component,
  ElementRef,
  EventEmitter,
  Output,
  HostListener,
  Input,
} from '@angular/core';

@Component({
  selector: 'lib-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.css'],
})
export class DatePickerComponent {
  @Output() dateSelected = new EventEmitter<string>(); // For single date
  @Output() rangeSelected = new EventEmitter<{
    startDate: string;
    endDate: string;
  }>(); // For date range
  @Input() isRange: boolean = false;

  showSinglePopup = false;
  showStartPopup = false;
  showEndPopup = false;
  popupType: string = '';
  singleDate: Date | null = null;
  startDate: Date | null = null;
  endDate: Date | null = null;
  formattedSingleDate: string = '';
  formattedStartDate: string = '';
  formattedEndDate: string = '';

  currentMonth: number = new Date().getMonth();
  currentYear: number = new Date().getFullYear();

  days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Ap',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  constructor(private elementRef: ElementRef) {}

  get calendarDates(): Date[] {
    const dates: Date[] = [];
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);

    const daysFromPrevMonth = firstDay.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6
    for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
      dates.push(
        new Date(
          firstDay.getFullYear(),
          firstDay.getMonth(),
          firstDay.getDate() - i - 1
        )
      );
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      dates.push(new Date(this.currentYear, this.currentMonth, i));
    }

    return dates;
  }
  isPrevMonth(date: Date): boolean {
    return (
      date.getMonth() < this.currentMonth ||
      (date.getMonth() === 11 && this.currentMonth === 0)
    ); // Handles December to January case
  }
  togglePopup(type: string): void {
    if (type === 'start') {
      this.showStartPopup = !this.showStartPopup;
    } else if (type === 'end') {
      this.showEndPopup = !this.showEndPopup;
    }
    this.showSinglePopup = !this.showSinglePopup;
  }

  changeMonth(offset: number): void {
    this.currentMonth += offset;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
  }
  selectSingleDate(date: Date): void {
    this.singleDate = date;
    this.formattedSingleDate = this.formatDate(this.singleDate);
    this.showSinglePopup = false;
    this.dateSelected.emit(this.formattedSingleDate);
  }
  selectStartDate(date: Date): void {
    this.startDate = date;
    this.formattedStartDate = this.formatDate(this.startDate);
    this.showStartPopup = false;
    if (this.startDate && this.endDate) {
      this.rangeSelected.emit({
        startDate: this.formattedStartDate,
        endDate: this.formattedEndDate,
      });
    }
  }
  selectEndDate(date: Date): void {
    this.endDate = date;
    this.formattedEndDate = this.formatDate(this.endDate);
    this.showEndPopup = false;
    if (this.startDate && this.endDate) {
      this.rangeSelected.emit({
        startDate: this.formattedStartDate,
        endDate: this.formattedEndDate,
      });
    }
  }
  isSelectedSingleDate(date: Date): boolean {
    return (
      this.singleDate !== null &&
      this.singleDate.toDateString() === date.toDateString()
    );
  }
  isSelectedStartDate(date: Date): boolean {
    return (
      this.startDate !== null &&
      this.startDate.toDateString() === date.toDateString()
    );
  }

  isSelectedEndDate(date: Date): boolean {
    return (
      this.endDate !== null &&
      this.endDate.toDateString() === date.toDateString()
    );
  }
  isDateInRange(date: Date): boolean | null {
    return (
      this.startDate &&
      this.endDate &&
      date > this.startDate &&
      date < this.endDate
    );
  }
  isStartDate(date: Date): boolean | null {
    return this.startDate && date.getTime() === this.startDate.getTime();
  }

  isEndDate(date: Date): boolean | null {
    return this.endDate && date.getTime() === this.endDate.getTime();
  }
  formatDate(date: Date): string {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }
  clear() {
    this.startDate = null;
    this.endDate = null;
  }
  closeAllPopups() {
    this.showSinglePopup = false;
    this.showStartPopup = false;
    this.showEndPopup = false;
  }
  @HostListener('document:click', ['$event']) //to close popups on clicking outside the picker
  onDocumentClick(event: MouseEvent): void {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.closeAllPopups();
    }
  }
}
