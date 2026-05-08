import { Component, OnInit } from '@angular/core';
import { ApplicationListComponent } from '../application-list/application-list.component';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [ApplicationListComponent],
  template: `<app-application-list />`
})
export class MyApplicationsComponent implements OnInit {
  ngOnInit(): void {}
}
