import { Component, Input } from '@angular/core';

export interface TabBar {
  id: string;
  title: string;
  content: string;
  active?: boolean;
  disabled?: boolean;
}

@Component({
  selector: 'lib-tab-bar',
  templateUrl: './tab-bar.component.html',
  styleUrls: ['./tab-bar.component.css'],
})
export class TabBarComponent {
  @Input() tabbar: TabBar[] = []; // Dynamic tabs data passed from the parent component

  ngOnInit(): void {
    // If no tab is marked as active, activate the first one by default
    const hasActiveTab = this.tabbar.some(tab => tab.active);
    if (!hasActiveTab && this.tabbar.length > 0) {
      this.tabbar[0].active = true;
    }
  }

  selectTab(selectedTab: TabBar): void {
    // Ignore clicks on disabled tabs
    if (selectedTab.disabled) return;

    // Update active status of tabs
    this.tabbar.forEach(tab => (tab.active = false));
    selectedTab.active = true;
  }
}
