import { Component, signal } from '@angular/core';
import { AnaliseIndividualPreNatal } from '../../../shared/components/analise-individual-pre-natal/analise-individual-pre-natal';
import { HemogramaPacientes } from '../../mocks/hemograma.mock';
@Component({
  imports: [ AnaliseIndividualPreNatal],
  selector: 'app-analise-individual-eritrograma-pre-natal',
  styleUrl: './analise-individual-eritrograma-pre-natal.css',
  templateUrl: './analise-individual-eritrograma-pre-natal.html',
})
export class AnaliseIndividualEritrogramaPreNatal {
  HemogramaPacientes = signal(HemogramaPacientes[0].eritrograma)
}
