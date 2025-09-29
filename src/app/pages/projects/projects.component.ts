import {
  AfterViewInit, Component, ElementRef, QueryList, ViewChildren,
  computed, inject, signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';

interface Project {
  slug: string;
  title: { pt: string; en: string };
  desc: { pt: string; en: string };
  tags: string[];
  year?: number;
  cover?: string;
  link?: string;
  repo?: string;
  animated?: boolean;   // <-- animação
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements AfterViewInit {
  lang = inject(LanguageService);

  textos = {
    pt: { paragrafo: 'Aqui estão alguns dos meus principais projetos.', buscar: 'Buscar projetos...', todas_tags: 'Todas as tags', recentes: 'Mais recentes', az: 'A–Z' },
    en: { paragrafo: 'Here are some of my main projects.',           buscar: 'Search projects...',   todas_tags: 'All tags',     recentes: 'Newest',       az: 'A–Z' }
  };
  paragrafo  = computed(() => this.lang.inglesAtivo() ? this.textos.en.paragrafo  : this.textos.pt.paragrafo);
  buscar     = computed(() => this.lang.inglesAtivo() ? this.textos.en.buscar     : this.textos.pt.buscar);
  todas_tags = computed(() => this.lang.inglesAtivo() ? this.textos.en.todas_tags : this.textos.pt.todas_tags);
  recentes   = computed(() => this.lang.inglesAtivo() ? this.textos.en.recentes   : this.textos.pt.recentes);
  az         = computed(() => this.lang.inglesAtivo() ? this.textos.en.az         : this.textos.pt.az);

  tags: string[] = ['Angular','Firebase','Node','Design','Charts'];

  query = signal('');
  selectedTag = signal('');
  sortBy = signal<'year' | 'title'>('year');

  projects = signal<Project[]>([
    { slug:'focapp', title:{pt:'Focapp', en:'Focapp'}, desc:{pt:'App de estudos com Pomodoro', en:'Study app with Pomodoro timer'}, tags:['Angular','Firebase'], year:2025, cover:'assets/projects/focapp.webp' },
    { slug:'meu-dinheiro-simples', title:{pt:'Meu Dinheiro Simples', en:'My Simple Money'}, desc:{pt:'Controle financeiro pessoal', en:'Personal finance tracker'}, tags:['Angular','Charts'], year:2025, cover:'assets/projects/mds.webp' },
    { slug:'sendpitch', title:{pt:'SendPitch', en:'SendPitch'}, desc:{pt:'Propostas profissionais instantâneas', en:'Instant professional proposals'}, tags:['Angular','Firebase'], year:2025, cover:'assets/projects/sendpitch.webp' },
  ]);

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const tag = this.selectedTag();
    const sort = this.sortBy();

    let list = this.projects().filter(p =>
      (!tag || p.tags.includes(tag)) &&
      (!q || `${p.title.pt} ${p.title.en} ${p.desc.pt} ${p.desc.en} ${p.tags.join(' ')}`.toLowerCase().includes(q))
    );

    list = list.sort((a,b) => sort === 'year'
      ? (b.year ?? 0) - (a.year ?? 0)
      : a.title.pt.localeCompare(b.title.pt)
    );

    return list;
  });

  getTitle(p: Project) { return this.lang.inglesAtivo() ? p.title.en : p.title.pt; }
  getDesc(p: Project)  { return this.lang.inglesAtivo() ? p.desc.en  : p.desc.pt;  }

  /* ===== Animação dos cards ===== */
  @ViewChildren('cardEl') cardEls!: QueryList<ElementRef<HTMLElement>>;

  ngAfterViewInit() {
    const elements = this.cardEls.toArray().map(r => r.nativeElement);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // encontra o card correspondente na lista "filtered" atual ou no array original
          const el = entry.target as HTMLElement;
          const index = elements.indexOf(el);
          if (index >= 0) {
            // como *ngFor renderiza a partir de filtered(), precisamos achar pelo título do DOM
            const titleEl = el.querySelector('.title') as HTMLElement | null;
            const titleText = titleEl?.textContent?.trim();
            const proj = this.projects().find(p => this.getTitle(p) === titleText);
            if (proj && !proj.animated) {
              proj.animated = true;
              // atualiza sinal para refletir a mudança
              this.projects.update(arr => arr.map(x => x === proj ? ({ ...x }) : x));
            }
          }
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    elements.forEach(el => obs.observe(el));
  }
}
