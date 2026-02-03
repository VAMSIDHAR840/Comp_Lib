import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.css'],
})
export class AvatarComponent implements OnInit {
  constructor() {}
  @Input() imgSource: string = '';
  @Input() pixelsSize: number = 70;
  @Input() name: string = '';
  ngOnInit(): void {}
}
