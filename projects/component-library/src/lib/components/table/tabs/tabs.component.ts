import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface Tab {
  id: string;
  title: string;
  active?: boolean;
  disabled?: boolean;
}

@Component({
  selector: 'lib-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.css'],
})
export class TabsComponent {
  @Input() tabs: Tab[] = [];
  @Output() selectedTab = new EventEmitter<any>();
  ngOnInit(): void {
    if (!this.tabs.some(tab => tab.active)) {
      // Set the first tab as active if none are active
      this.tabs[0].active = true;
    }
  }

  selectTab(tab: Tab): void {
    if (tab.disabled) return;
    this.tabs.forEach(t => (t.active = false));
    tab.active = true;
    this.selectedTab.emit(tab);
  }
}
