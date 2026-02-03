import { NgModule } from '@angular/core';
import { ButtonComponent } from './components/button/button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NotificationComponent } from './components/notification/notification.component';
import { SideBarComponent } from './components/side-bar/side-bar.component';
import { TopBarComponent } from './components/top-bar/top-bar.component';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { SearchComponent } from './components/search/search.component';
import { AlertComponent } from './components/alert//alert.component';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import {
  ProgressBarComponent,
  BgColor,
  NumberDecimalPipe,
} from './components/progress-bar/progress-bar.component';
import { InputFieldDropdownComponent } from './components/input-field-dropdown/input-field-dropdown.component';

import { CustomIconComponent } from './components/custom-icon/custom-icon.component';
import { SplitButtonComponent } from './components/split-button/split-button.component';
import { ToggleComponent } from './components/toggle/toggle.component';
import { TabBarComponent } from './components/tab-bar/tab-bar.component';
import { TabsComponent } from './components/table/tabs/tabs.component';
import { LoaderComponentComponent } from './components/loader-component/loader-component.component';
import { ContainerComponent } from './components/container/container.component';
import { ConnectorListComponent } from './components/connector-list/connector-list.component';
import { AvatarComponent } from './components/avatar/avatar.component';
import { SegmentedIconComponent } from './components/segmented-icon/segmented-icon.component';
import {
  TableComponent,
  TableValuePipe,
} from './components/table/table.component';
import { DatePickerComponent } from './components/date-picker/date-picker.component';
import { ModelComponent } from './components/model/model.component';
import { CollapseComponent } from './components/collapse/collapse.component';
import { ChipComponent } from './components/chip/chip.component';
import { TagComponent } from './components/tag/tag.component';
import { FilterButtonComponent } from './components/filter-button/filter-button.component';
import { FilterChipsComponent } from './components/filter-chips/filter-chips.component';
import { StepInputComponent } from './components/step-input/step-input.component';
import { SwitchComponent } from './components/switch/switch.component';
import { DropdownButtonComponent } from './components/dropdown-button/dropdown-button.component';
import {
  MatTooltipModule,
  MAT_TOOLTIP_DEFAULT_OPTIONS,
} from '@angular/material/tooltip';
import { SearchAiComponent } from './components/search-ai/search-ai.component';

@NgModule({
  declarations: [
    ButtonComponent,
    NotificationComponent,
    SideBarComponent,
    TopBarComponent,
    SpinnerComponent,
    SearchComponent,
    CustomIconComponent,
    AlertComponent,
    BreadcrumbComponent,
    ProgressBarComponent,
    InputFieldDropdownComponent,
    SplitButtonComponent,
    ToggleComponent,
    TabBarComponent,
    TabsComponent,
    LoaderComponentComponent,
    ContainerComponent,
    ConnectorListComponent,
    AvatarComponent,
    SegmentedIconComponent,
    TableComponent,
    DatePickerComponent,
    ModelComponent,
    CollapseComponent,
    ChipComponent,
    TableValuePipe,
    TagComponent,
    FilterButtonComponent,
    FilterChipsComponent,
    StepInputComponent,
    SwitchComponent,
    DropdownButtonComponent,
    NumberDecimalPipe,
    BgColor,
    SearchAiComponent,
  ],
  imports: [CommonModule, RouterModule, MatTooltipModule],
  providers: [
    {
      provide: MAT_TOOLTIP_DEFAULT_OPTIONS,
      useValue: {
        showDelay: 0,
        hideDelay: 0,
        touchendHideDelay: 0,
        position: 'below',
        touchGestures: 'auto',
        class: 'mat-mdc-tooltip',
      },
    },
  ],
  exports: [
    ButtonComponent,
    SideBarComponent,
    TopBarComponent,
    SpinnerComponent,
    SearchComponent,
    CustomIconComponent,
    NotificationComponent,
    AlertComponent,
    BreadcrumbComponent,
    ProgressBarComponent,
    InputFieldDropdownComponent,
    ToggleComponent,
    TabsComponent,
    TabBarComponent,
    LoaderComponentComponent,
    ContainerComponent,
    ConnectorListComponent,
    AvatarComponent,
    SegmentedIconComponent,
    TableComponent,
    DatePickerComponent,
    ModelComponent,
    CollapseComponent,
    ChipComponent,
    TagComponent,
    FilterButtonComponent,
    FilterChipsComponent,
    StepInputComponent,
    SwitchComponent,
    DropdownButtonComponent,
    RouterModule,
    MatTooltipModule,
    SearchAiComponent,
  ],
})
export class ComponentLibraryModule {}
