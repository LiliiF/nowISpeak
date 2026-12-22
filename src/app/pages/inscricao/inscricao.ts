import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inscricao',
  imports: [RouterLink],
  templateUrl: './inscricao.html',
  styleUrl: './inscricao.scss'
})
export class Inscricao {
  statusMessage = '';

  onSubmit(event: SubmitEvent): void {
    event.preventDefault();

    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) {
      return;
    }

    this.statusMessage = 'Sua inscrição não foi enviada: o formulário ainda não está conectado ao serviço de inscrições.';
  }
}
