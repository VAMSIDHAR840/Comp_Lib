import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ComponentLibraryModule } from 'component-library';
import { ButtonComponentComponent } from './components/button-component/button-component.component';
import { SideBarComponentComponent } from './components/side-bar-component/side-bar-component.component';
import { TobBarComponentComponent } from './components/tob-bar-component/tob-bar-component.component';
import { HttpClientModule } from '@angular/common/http';
import { AlertComponentComponent } from './components/alert-component/alert-component.component';
import { BreadcrumbComponentComponent } from './components/breadcrumb-component/breadcrumb-component.component';
import { InputfieldDropdownComponentComponent } from './components/inputfield-dropdown-component/inputfield-dropdown-component.component';
import { NotificationComponentComponent } from './components/notification-component/notification-component.component';
import { ProgressBarComponentComponent } from './components/progress-bar-component/progress-bar-component.component';
import { TabBarComponentComponent } from './components/tab-bar-component/tab-bar-component.component';
import { TabsComponentComponent } from './components/tabs-component/tabs-component.component';
import { ToggleComponentsComponent } from './components/toggle-components/toggle-components.component';
import { IconListComponent } from './components/icon-list/icon-list.component';
import { ConnectorListComponentComponent } from './components/connector-list-component/connector-list-component.component';
import { PinComponent } from './components/pin/pin.component';
import { SaveComponent } from './components/save/save.component';
import { MoreComponent } from './components/more/more.component';
import { AddComponent } from './components/add/add.component';
import { TableComponentComponent } from './components/table-component/table-component.component';
// import { TableCheckboxComponentComponent } from './components/table-checkbox-component/table-checkbox-component.component';
import { ChipComponentComponent } from './components/chip-component/chip-component.component';
import { AvatarComponentComponent } from './components/avatar-component/avatar-component.component';
import { SegmentComponentComponent } from './components/segment-component/segment-component.component';
import { ModelComponent } from './components/model/model.component';
import { DatePickerComponentComponent } from './components/date-picker-component/date-picker-component.component';
import { LabelComponentComponent } from './components/label-component/label-component.component';
import { FilterButtonComponentComponent } from './components/filter-button-component/filter-button-component.component';
import { StepInputComponentComponent } from './components/step-input-component/step-input-component.component';
import { SwitchComponentComponent } from './components/switch-component/switch-component.component';

@NgModule({
  declarations: [
    AppComponent,
    ButtonComponentComponent,
    SideBarComponentComponent,
    TobBarComponentComponent,
    AlertComponentComponent,
    BreadcrumbComponentComponent,
    InputfieldDropdownComponentComponent,
    NotificationComponentComponent,
    ProgressBarComponentComponent,
    TabBarComponentComponent,
    TabsComponentComponent,
    ToggleComponentsComponent,
    IconListComponent,
    ConnectorListComponentComponent,
    PinComponent,
    SaveComponent,
    MoreComponent,
    AddComponent,
    TableComponentComponent,
    // TableCheckboxComponentComponent,
    ChipComponentComponent,
    AvatarComponentComponent,
    SegmentComponentComponent,
    ModelComponent,
    DatePickerComponentComponent,
    LabelComponentComponent,
    FilterButtonComponentComponent,
    StepInputComponentComponent,
    SwitchComponentComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    ComponentLibraryModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
