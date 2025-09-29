import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LanguageService } from '../../services/language.service';


@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
})
export class ContactComponent {
  lang = inject(LanguageService);
  fb = inject(FormBuilder);


  myEmail = 'davimacieloficiall@gmail.com';
  myWhats = '5588997652424';

  t = {
    pt: {
      title: 'Contato',
      subtitle: 'Fale comigo — respondo o quanto antes.',
      name: 'Seu nome',
      email: 'Seu e-mail',
      subject: 'Assunto (opcional)',
      message: 'Mensagem',
      send: 'Enviar mensagem',
      or: 'ou',
      emailMe: 'Enviar e-mail',
      whatsappMe: 'Chamar no WhatsApp',
      success: 'Mensagem preparada no seu e-mail. Obrigado!',
      errors: {
        name: 'Informe seu nome.',
        email: 'Informe um e-mail válido.',
        message: 'Escreva uma mensagem (mín. 10 caracteres).'
      },
      placeholders: {
        name: 'Ex.: Davi Maciel',
        email: 'Ex.: voce@exemplo.com',
        subject: 'Ex.: Orçamento de landing page',
        message: 'Conte um pouco sobre o que você precisa…'
      }
    },
    en: {
      title: 'Contact',
      subtitle: 'Get in touch — I’ll get back soon.',
      name: 'Your name',
      email: 'Your email',
      subject: 'Subject (optional)',
      message: 'Message',
      send: 'Send message',
      or: 'or',
      emailMe: 'Send email',
      whatsappMe: 'Message on WhatsApp',
      success: 'Message prepared in your email client. Thanks!',
      errors: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email.',
        message: 'Please write a message (min. 10 characters).'
      },
      placeholders: {
        name: 'e.g., Davi Maciel',
        email: 'e.g., you@example.com',
        subject: 'e.g., Landing page quote',
        message: 'Tell me briefly what you need…'
      }
    }
  };

  L = <K extends keyof typeof this.t['pt']>(k: K) => this.lang.inglesAtivo() ? this.t.en[k] : this.t.pt[k];
  E = (k: keyof typeof this.t['pt']['errors']) => this.lang.inglesAtivo() ? this.t.en.errors[k] : this.t.pt.errors[k];
  P = (k: keyof typeof this.t['pt']['placeholders']) => this.lang.inglesAtivo() ? this.t.en.placeholders[k] : this.t.pt.placeholders[k];

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  sending = signal(false);
  sent = signal(false);

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);

    const { name, email, subject, message } = this.form.value;
    const subj = encodeURIComponent(`[PORTFÓLIO] ${subject || (this.lang.inglesAtivo() ? 'New message' : 'Nova mensagem')}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`
    );

    const href = `mailto:${this.myEmail}?subject=${subj}&body=${body}`;
    window.location.href = href;

    setTimeout(() => {
      this.sending.set(false);
      this.sent.set(true);
    }, 400);
  }

  openWhats() {
    const base = `https://wa.me/${this.myWhats}`;
    const txt = encodeURIComponent(
      this.lang.inglesAtivo()
        ? 'Hi! I came from your portfolio. Can we talk?'
        : 'Olá! Vim pelo seu portfólio. Podemos conversar?'
    );
    window.open(`${base}?text=${txt}`, '_blank');
  }

  openEmail() {
    const subj = encodeURIComponent(this.lang.inglesAtivo() ? 'Portfolio contact' : 'Contato pelo portfólio');
    window.location.href = `mailto:${this.myEmail}?subject=${subj}`;
  }

  hasError(path: 'name'|'email'|'message', type: string) {
    const c = this.form.get(path);
    return !!(c && c.touched && c.hasError(type));
  }
}
