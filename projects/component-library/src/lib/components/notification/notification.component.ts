import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'lib-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css', '../../styles/styles.scss'],
})
export class NotificationComponent {
  @Input() classNames: string = 'notification-danger';
  @Input() title: string = 'Connector_abc : Table_xyz';
  @Input() label: string = 'Ingestion_Job_1 failed : dd/mm/yy';
  @Input() badgemessage: string = 'Diagonse';
  @Output() onClose = new EventEmitter<void>();

  onCloseNotification(): void {
    this.onClose.emit();
  }

  anchors = [
    {
      classNames1: 'btn-outline-primary',
    },
  ];
}
