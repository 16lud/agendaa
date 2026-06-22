import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Contato, TipoContato } from '../models/contato';

@Component({
  selector: 'app-adiciona-contato',
  templateUrl: './adiciona-contato.component.html'
})
export class AdicionaContatoComponent {
  contatos: Contato[] = [];
  tipos = Object.values(TipoContato);

  form = this.fb.group({
    nome: ['', Validators.required],
    telefone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    aniversario: [''],
    tipo: ['', Validators.required]
  });

  constructor(private fb: FormBuilder) {}

  adicionar() {
    if (this.form.invalid) return;

    const v = this.form.value;

    this.contatos.push(
      new Contato(
        v.nome!,
        v.telefone!,
        v.email!,
        v.aniversario || '',
        v.tipo as TipoContato
      )
    );

    this.form.reset();
  }
}
