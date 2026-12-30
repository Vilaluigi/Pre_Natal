import { Component } from '@angular/core';
import { UserSession } from '../../../core/services/user-session';
import { ButtonPreNatal } from '../../../shared/components/button-pre-natal/button-pre-natal';

@Component({
  imports: [ButtonPreNatal],
  selector: 'app-info-student-pre-natal',
  styleUrl: './info-student-pre-natal.css',
  templateUrl: './info-student-pre-natal.html',
})
export class InfoStudentPreNatal {

constructor( private userSession:UserSession){}
 iniciarSessao(){
  this.userSession.gerarSessao()
 }
}
