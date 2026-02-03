import { Component, OnInit } from '@angular/core';
import { icons } from 'component-library';

@Component({
  selector: 'app-icon-list',
  templateUrl: './icon-list.component.html',
  styleUrls: ['./icon-list.component.scss'],
})
export class IconListComponent implements OnInit {
  icons = icons;
  iconList: any[] = [];

  ngOnInit(): void {
    this.iconList = Object.keys(this.icons);
  }
}
