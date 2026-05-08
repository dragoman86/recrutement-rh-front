import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, FooterComponent],
  template: `
    <div class="app-shell">
      <aside class="d-none d-lg-block app-sidebar">
        <app-sidebar />
      </aside>
      <div class="offcanvas offcanvas-start" tabindex="-1" id="mobileSidebar">
        <app-sidebar />
      </div>
      <div class="app-main">
        <app-navbar />
        <main class="p-3 p-md-4">
          <router-outlet />
        </main>
        <app-footer />
      </div>
    </div>
  `,
  styles: [`
    .app-shell { min-height: 100vh; display: flex; }
    .app-sidebar { width: 260px; min-height: 100vh; position: sticky; top: 0; }
    .app-main { min-width: 0; flex: 1; display: flex; flex-direction: column; }
    main { flex: 1; }
    .offcanvas { width: 260px; background: var(--app-sidebar); }
  `]
})
export class MainLayoutComponent {}
