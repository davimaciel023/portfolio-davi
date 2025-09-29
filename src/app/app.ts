import { Component, inject, signal, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from './services/language.service';
import { Home } from "./pages/home/home";
import { About } from "./pages/about/about";
import { ProjectsComponent } from './pages/projects/projects.component';
import { PortfolioComponent } from './pages/portfolio/portfolio';
import { ContactComponent } from './pages/contact/contact';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [ Home, About, ProjectsComponent, PortfolioComponent, ContactComponent, CommonModule],
  styleUrl: './app.scss'
})
export class App {
  constructor(private router: Router) {}

  lang = inject(LanguageService);

  private headerOffset = 72;
  private scrollTo(id: string, offset = this.headerOffset) {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  setLang(code: 'pt' | 'en') {
  const wantEn = code === 'en';
  if (this.lang.inglesAtivo() !== wantEn) {
    this.lang.toggle();
  }
  this.closeMenu();
}

  home() { this.scrollTo('home');  this.closeMenu(); }
  about() { this.scrollTo('about'); this.closeMenu(); }
  projects() { this.scrollTo('projects'); this.closeMenu(); }
  portfolio() { this.scrollTo('portfolio'); this.closeMenu(); }
  contact() { this.scrollTo('contact'); this.closeMenu(); }

  menuOpen = signal(false);

  toggleMenu() {
    const next = !this.menuOpen();
    this.menuOpen.set(next);
    document.body.style.overflow = next ? 'hidden' : '';
  }

  closeMenu() {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      document.body.style.overflow = '';
    }
  }

  onNavClick(evt: Event) {
    this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  onEsc() { this.closeMenu(); }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth > 900) this.closeMenu();
  }
}
