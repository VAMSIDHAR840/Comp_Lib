import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  Input,
  ViewChild,
  ElementRef,
} from '@angular/core';

@Component({
  selector: 'lib-search-ai',
  templateUrl: './search-ai.component.html',
  styleUrls: ['./search-ai.component.scss'],
})
export class SearchAiComponent implements OnInit {
  @ViewChild('searchInput') searchInput!: ElementRef;
  @Output() filterValue: EventEmitter<string> = new EventEmitter<string>();
  @Output() searchTriggered: EventEmitter<string> = new EventEmitter<string>();
  @Output() accept: EventEmitter<void> = new EventEmitter<void>();
  @Output() reject: EventEmitter<void> = new EventEmitter<void>();
  @Output() stop: EventEmitter<void> = new EventEmitter<void>();
  @Output() regenerate: EventEmitter<void> = new EventEmitter<void>();
  @Output() close: EventEmitter<void> = new EventEmitter<void>();
  @Input() placeholder: string = ''; // Default placeholder

  loading = false;
  showButtons = false;

  constructor() {}

  ngOnInit(): void {}

  triggerSearch(): void {
    this.loading = true;
    this.showButtons = false;
    const inputValue = this.searchInput.nativeElement.value || '';
    this.filterValue.emit(inputValue);
    this.searchTriggered.emit(inputValue);
  }

  onKeyup(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.triggerSearch();
    }
  }

  setLoadingDone(): void {
    this.loading = false;
    this.showButtons = true;
  }

  onAccept(): void {
    this.accept.emit();
    this.resetState();
  }

  onReject(): void {
    this.reject.emit();
    this.resetState();
  }

  onStop(): void {
    this.stop.emit();
    this.resetState();
  }

  onRegenerate(): void {
    this.regenerate.emit();
  }

  onClose(): void {
    this.close.emit();
    this.resetState();
  }

  private resetState(): void {
    this.loading = false;
    this.showButtons = false;
    if (this.searchInput) {
      this.searchInput.nativeElement.value = '';
    }
  }
}
