import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  inglesAtivo = signal(false);

  toggle() {
    this.inglesAtivo.update(v => !v);
  }

  setEnglish(v: boolean) {
    this.inglesAtivo.set(v);
  }
}
