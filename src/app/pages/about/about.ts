import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

  lang = inject(LanguageService);

  textos = {
    pt: {
      titulo: 'Sobre Mim',
      texto: 'Ajudo empresas e profissionais a terem uma presença digital forte, criando sites modernos, rápidos e elegantes. Meu foco é entregar páginas que passam confiança, atraem clientes e transformam visitas em resultados.'
    },

    en: {
      titulo: 'About Me',
      texto: 'I help businesses and professionals build a strong digital presence by creating modern, fast and elegant websites. My focus is on delivering pages that inspire trust, attract clients and turn visits into results.'
    }
  }


}
