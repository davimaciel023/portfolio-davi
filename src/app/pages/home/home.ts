import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home {
  lang = inject(LanguageService);

  textos = {
    pt: {
      paragrafo: 'Desenvolvedor Web.',
      projects: 'Projetos',
      btn_portfolio: 'Portfólio'
    },
    en: {
      paragrafo: 'Web Developer.',
      projects: 'Projects',
      btn_portfolio: 'Portfolio'
    }
  };

  paragrafo   = computed(() => this.lang.inglesAtivo() ? this.textos.en.paragrafo   : this.textos.pt.paragrafo);
  projects  = computed(() => this.lang.inglesAtivo() ? this.textos.en.projects  : this.textos.pt.projects);
  btn_portfolio = computed(() => this.lang.inglesAtivo() ? this.textos.en.btn_portfolio : this.textos.pt.btn_portfolio);

  private headerOffset = 72;

  goTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - this.headerOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}
