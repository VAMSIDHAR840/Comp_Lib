import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-side-bar-component',
  templateUrl: './side-bar-component.component.html',
  styleUrls: ['./side-bar-component.component.scss'],
})
export class SideBarComponentComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {}

  selectedNavItem(navItem: any) {
    // console.log(navItem.route);
    // if (navItem?.route) {
    //   console.log(navItem.route);
    //   window.location.href = navItem.route;
    // }
  }
}
