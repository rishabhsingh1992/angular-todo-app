import { Component, EventEmitter, inject, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthService } from '@features/auth/services/auth/auth.service';
import { AsyncPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    AsyncPipe,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
  ],
  templateUrl: './header.layout.html',
  styleUrl: './header.layout.scss',
})
export class HeaderLayout {
  private router = inject(Router);
  private authService = inject(AuthService);

  @Output() sidenavToggleEvent = new EventEmitter();

  readonly user$ = this.authService.user$;

  toggleSidenav() {
    this.sidenavToggleEvent.emit();
  }

  async signOut() {
    await this.authService.signOut();

    this.router.navigate(['/auth/sign-in']);
  }
}
