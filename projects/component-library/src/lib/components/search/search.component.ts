import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';

@Component({
  selector: 'lib-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {
  @Output() filterValue: EventEmitter<string> = new EventEmitter<string>();
  @Input() placeholder: string = ''; // Default placeholder

  constructor() {}

  ngOnInit(): void {}

  onKeyup(event: KeyboardEvent): void {
    const inputValue = (event.target as HTMLInputElement)?.value || '';
    this.filterValue.emit(inputValue);
  }
}
