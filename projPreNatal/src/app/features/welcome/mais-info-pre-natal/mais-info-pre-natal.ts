import { Component, OnInit, signal } from '@angular/core';
import { ButtonPreNatal } from '../../../shared/components/button-pre-natal/button-pre-natal';
import { UserSession } from '../../../core/services/user-session';

interface TrimestreItem {
  titulo: string;
  periodo: string;
  imagem: string;
}
@Component({
  imports: [ButtonPreNatal],
  selector: 'app-mais-info-pre-natal',
  styleUrl: './mais-info-pre-natal.css',
  templateUrl: './mais-info-pre-natal.html',
})
export class MaisInfoPreNatal implements OnInit {
  constructor( private userSession:UserSession){}

  ngOnInit(): void {
       this.userSession.gerarSessao()

  }
  trimestres = signal<TrimestreItem[]>([
    { titulo: '1º Trimestre', periodo: '1-3 meses', imagem: 'assets/1trimestre.png' },
    { titulo: '2º Trimestre', periodo: '4-6 meses', imagem: 'assets/2trimestre.png' },
    { titulo: '3º Trimestre', periodo: '7-9 meses', imagem: 'assets/3trimestre.png' },
  ]);

}
