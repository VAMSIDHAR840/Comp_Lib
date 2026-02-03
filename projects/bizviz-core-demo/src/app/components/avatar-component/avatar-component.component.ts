import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-avatar-component',
  templateUrl: './avatar-component.component.html',
  styleUrls: ['./avatar-component.component.scss'],
})
export class AvatarComponentComponent implements OnInit {
  imagePath: string = '../assets/images/DSC_0045_page-0001.jpg';
  imagePath1: string = '../assets/images/DSC_0045_page-000.jpg';
  nameValue: string = 'Vamsidhar';
  nameValue1: string = 'BDB';
  constructor() {}

  ngOnInit(): void {}
}
