import { Component, OnInit, signal } from '@angular/core';
import { HemogramaPacientes } from '../../mocks/hemograma.mock';
import { ButtonPreNatal } from '../../../shared/components/button-pre-natal/button-pre-natal';
import { UserSession } from '../../../core/services/user-session';


@Component({
  imports: [ ButtonPreNatal],
  selector: 'app-home-hemograma-pre-natal',
  styleUrl: './home-hemograma-pre-natal.css',
  templateUrl: './home-hemograma-pre-natal.html',
})
export class HomeHemogramaPreNatal implements OnInit {

  constructor(private userSession:UserSession){}
  //HemogramaPacientes = HemogramaPacientes
  HemogramaPacientes = signal(HemogramaPacientes)
  ngOnInit(): void {
    //this.HemogramaPacientes.set(HemogramaPacientes)
  }
}
