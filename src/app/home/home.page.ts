import { Component } from '@angular/core';

import { MatSidenavModule } from '@angular/material/sidenav';

import { HeaderLayout } from '@ui/layout/header/header.layout';
import { SidebarLayout } from '@ui/layout/sidebar/sidebar.layout';

import { ListComponent } from '@features/tasks/components/list/list.component';

@Component({
  selector: 'app-home',
  imports: [MatSidenavModule, HeaderLayout, SidebarLayout, ListComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {}
