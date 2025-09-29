import {
  AfterViewInit, Component, ElementRef, QueryList, ViewChildren,
  inject, NgZone
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

type ItemType = 'experience' | 'education' | 'milestone';
interface Skill { label: string; level: number; animated?: boolean; }
interface TimelineItem {
  year: string;
  type: ItemType;
  title: { pt: string; en: string };
  desc:  { pt: string; en: string };
  right?: boolean;
  animated?: boolean; // ⬅ animação
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.scss']
})
export class PortfolioComponent implements AfterViewInit {
  lang = inject(LanguageService);
  zone = inject(NgZone);

  /* ===== Habilidades (percentuais) ===== */
  skills: Skill[] = [
    { label: 'Angular',     level: 95 },
    { label: 'Ionic',       level: 85 },
    { label: 'Firebase',    level: 90 },
    { label: 'TypeScript',  level: 90 },
    { label: 'JavaScript',  level: 80 },
    { label: 'Html',        level: 98 },
    { label: 'Css',         level: 90 },
    { label: 'Python',      level: 70 },
    { label: 'Node.js',     level: 45 },
  ];

  /* ===== Timeline ===== */
  items: TimelineItem[] = [
    {
      year: '2025 – atual',
      type: 'experience',
      title: { pt: 'Projeto FAIFCE — AlertAlergo (Backend)', en: 'FAIFCE Project — AlertAlergo (Backend)' },
      desc:  { pt: 'Bolsa de 1 ano atuando como desenvolvedor backend.', en: '1-year scholarship working as a backend developer.' },
      right: true
    },
    {
      year: '2025 – cursando',
      type: 'education',
      title: { pt: 'ADS — IFCE Campus Boa Viagem', en: 'Systems Analysis & Development — IFCE Campus Boa Viagem' },
      desc:  { pt: 'Graduação em andamento.', en: 'Bachelor degree in progress.' }
    },
    {
      year: '2022 – 2025',
      type: 'education',
      title: { pt: 'Ensino Médio Técnico em Redes de Computadores — IFCE', en: 'High School Technical in Computer Networks — IFCE' },
      desc:  { pt: 'Formação técnica integrada ao ensino médio.', en: 'Technical formation integrated into high school.' },
      right: true
    },
    {
      year: 'Freelance',
      type: 'experience',
      title: { pt: 'Projetos próprios e para clientes', en: 'Personal and client projects' },
      desc:  { pt: 'Desenvolvimento de aplicações web e landing pages.', en: 'Web apps and landing pages development.' }
    }
  ];

  /* Refs dos elementos para IntersectionObserver */
  @ViewChildren('skillEl') skillEls!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('tlEl') tlEls!: QueryList<ElementRef<HTMLElement>>;

  ngAfterViewInit() {
    this.initSkillsObserver();
    this.initTimelineObserver();
  }

  private initSkillsObserver() {
    const elements = this.skillEls.toArray().map(r => r.nativeElement);
    const obs = new IntersectionObserver((entries) => {
      this.zone.run(() => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = elements.indexOf(entry.target as HTMLElement);
            if (idx >= 0 && !this.skills[idx].animated) this.skills[idx].animated = true;
            obs.unobserve(entry.target);
          }
        });
      });
    }, { threshold: 0.4 });
    elements.forEach(el => obs.observe(el));
  }

  private initTimelineObserver() {
    const elements = this.tlEls.toArray().map(r => r.nativeElement);
    const obs = new IntersectionObserver((entries) => {
      this.zone.run(() => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = elements.indexOf(entry.target as HTMLElement);
            if (idx >= 0 && !this.items[idx].animated) this.items[idx].animated = true;
            obs.unobserve(entry.target);
          }
        });
      });
    }, { threshold: 0.25 }); // aparece um pouco antes
    elements.forEach(el => obs.observe(el));
  }

  /* helpers de texto */
  tTitle(it: TimelineItem) { return this.lang.inglesAtivo() ? it.title.en : it.title.pt; }
  tDesc(it: TimelineItem)  { return this.lang.inglesAtivo() ? it.desc.en  : it.desc.pt; }

  trackByIndex = (i: number) => i;

  itemClasses(it: TimelineItem, i: number) {
    const isRight = typeof it.right === 'boolean' ? it.right : i % 2 === 0;
    return { item: true, right: isRight, ['is-' + it.type]: true };
  }
}
