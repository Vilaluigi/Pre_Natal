import { AfterViewInit, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CondutaCard {
  id: number;
  descricao: string;
  selecionado: boolean;
}
@Component({
  imports: [],
  selector: 'app-condutas-eritrograma',
  styleUrl: './condutas-eritrograma.css',
  templateUrl: './condutas-eritrograma.html',
})
export class CondutasEritrograma implements AfterViewInit {
  subtitulos = signal<string[]>([
    'Administração profilática de elementos hematínicos: Suplementação de Folato',
    'Fortificação de dieta',
    'Avaliação de queixas',
    'Suplementação de Vitaminas (Vit. C, B12)',
  ]);

  condutas = signal<CondutaCard[]>([
    { id: 1, descricao: 'Diariamente ou semanalmente suplemento de ferro oral em conjugação com educação para melhorar o cumprimento.', selecionado: false },
    { id: 2, descricao: 'Administração oral diária de 60mg de ferro elementar às populações bem nutridas, dos quais só 10% é aproveitado; nas populações carenciadas, recomendam-se suplementos diários de 120-240mg/dia.', selecionado: false },
    { id: 3, descricao: '', selecionado: false },
    { id: 4, descricao: 'Um comprimido de ácido fólico (1mg).', selecionado: false },
    { id: 5, descricao: 'Avaliar a dieta para inclusão de alimentos ricos em ácido fólico (fígado de boi, manteiga de amendoim, feijão vermelho, mingau de aveia, brócolis, aspargos).', selecionado: false },
    { id: 6, descricao: 'Suplementação de ácido fólico (5mg/dia) para profilaxia da anemia', selecionado: false },
  ]);

  toggleSelecao(id: number): void {
    this.condutas.update((lista) =>
      lista.map((item) =>
        item.id === id ? { ...item, selecionado: !item.selecionado } : item
      )
    );
     
     console.log("vou arrumar", this.condutas().reduce((acc:any,item:any)=>{
        if(item.selecionado === true){
          return acc +=  item.descricao;
        }

      },'') )

  }

  // avancar(): void {
  //   const selecionadas = this.condutas().filter((item) => item.selecionado);
  //   console.log('Condutas selecionadas:', selecionadas);
  // }
  ngAfterViewInit(): void {
    
  }
}
