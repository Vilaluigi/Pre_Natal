import { Component } from '@angular/core';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { GraphChart } from 'echarts/charts';
import { TooltipComponent, TitleComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { ECElementEvent, EChartsOption } from 'echarts';
import { ButtonPreNatal } from '../../../shared/components/button-pre-natal/button-pre-natal';

echarts.use([
  GraphChart,
  TooltipComponent,
  TitleComponent,
  CanvasRenderer,
]);

type GraphCategory =
  | 'eritrograma'
  | 'leucograma'
  | 'plaquetograma'
  | 'alteracao';

interface GraphNode {
  id: string;
  name: string;
  category: GraphCategory;
  x: number;
  y: number;
}

interface GraphLink {
  source: string;
  target: string;
  directed?: boolean;
}
@Component({
  imports: [NgxEchartsDirective, ButtonPreNatal],
  selector: 'app-grafo-pre-natal',
  styleUrl: './grafo-pre-natal.css',
  templateUrl: './grafo-pre-natal.html',
  providers: [provideEchartsCore({ echarts })],
})
export class GrafoPreNatal {
  private readonly colors: Record<GraphCategory, string> = {
    eritrograma: '#D94B43',
    leucograma: '#3988D5',
    plaquetograma: '#E9BF3C',
    alteracao: '#A0A0A0',
  };
  
graphNodes: GraphNode[] = [
    // ========================
    // ERITROGRAMA (Vermelho)
    // ========================
    { id: 'rdw', name: 'RDW', category: 'eritrograma', x: 260, y: 120 },
    { id: 'hcm', name: 'HCM', category: 'eritrograma', x: 140, y: 400 },
    { id: 'vcm', name: 'VCM', category: 'eritrograma', x: 180, y: 520 },
    { id: 'htc', name: 'Htc', category: 'eritrograma', x: 400, y: 360 },
    { id: 'contagem_eritrocitos', name: 'Contagem de Eritrócitos', category: 'eritrograma', x: 480, y: 310 },
    { id: 'chcm', name: 'CHCM', category: 'eritrograma', x: 580, y: 240 },
    { id: 'hb', name: 'Hb', category: 'eritrograma', x: 650, y: 300 },
    { id: 'vhs', name: 'VHS', category: 'eritrograma', x: 640, y: 430 },

    // ========================
    // LEUCOGRAMA (Azul)
    // ========================
    { id: 'leucocitos', name: 'Leucócitos', category: 'leucograma', x: 500, y: 50 },
    { id: 'basofilos', name: 'Basófilos', category: 'leucograma', x: 470, y: 140 },
    { id: 'neutrofilos', name: 'Neutrófilos', category: 'leucograma', x: 580, y: 160 },
    { id: 'eosinofilos', name: 'Eosinófilos', category: 'leucograma', x: 660, y: 200 },
    { id: 'linfocitos', name: 'Linfócitos', category: 'leucograma', x: 840, y: 350 },
    { id: 'monocitos', name: 'Monócitos', category: 'leucograma', x: 820, y: 470 },

    // ========================
    // PLAQUETOGRAMA (Amarelo)
    // ========================
    { id: 'plaquetas', name: 'Plaquetas', category: 'plaquetograma', x: 540, y: 590 },
    { id: 'vpm', name: 'VPM', category: 'plaquetograma', x: 660, y: 560 },
    { id: 'pdw', name: 'PDW', category: 'plaquetograma', x: 590, y: 690 },

    // ========================
    // ALTERAÇÕES (Cinza)
    // ========================
    // Topo / Leucograma
    { id: 'leucocitose', name: 'Leucocitose', category: 'alteracao', x: 380, y: 70 },
    { id: 'infeccoes', name: 'Infecções', category: 'alteracao', x: 590, y: 60 },
    { id: 'neutrofilia', name: 'Neutrofilia', category: 'alteracao', x: 690, y: 100 },
    { id: 'eosinopenia', name: 'Eosinopenia', category: 'alteracao', x: 760, y: 170 },
    { id: 'basopenia', name: 'Basopenia', category: 'alteracao', x: 460, y: 220 },
    { id: 'parasitoses', name: 'Parasitoses', category: 'alteracao', x: 740, y: 270 },
    { id: 'linfopenia', name: 'Linfopenia', category: 'alteracao', x: 830, y: 260 },
    { id: 'alergia', name: 'Alergia', category: 'alteracao', x: 730, y: 370 },
    { id: 'monocitose', name: 'Monocitose', category: 'alteracao', x: 760, y: 560 },

    // Centro / Eritrograma
    { id: 'eritropoiese', name: 'Eritropoiese', category: 'alteracao', x: 350, y: 180 },
    { id: 'folatos', name: 'Folatos', category: 'alteracao', x: 220, y: 210 },
    { id: 'ferro', name: 'Ferro', category: 'alteracao', x: 160, y: 290 },
    { id: 'vitb12', name: 'Vit B12', category: 'alteracao', x: 350, y: 270 },
    { id: 'anemia_ferropriva', name: 'Anemia Ferropriva', category: 'alteracao', x: 280, y: 340 },
    { id: 'anemia_megaloblastica', name: 'Anemia Megaloblástica', category: 'alteracao', x: 260, y: 440 },
    { id: 'anemia_fisiologica', name: 'Anemia Fisiológica', category: 'alteracao', x: 340, y: 520 },
    { id: 'hemodiluicao', name: 'Hemodiluição', category: 'alteracao', x: 470, y: 460 },
    { id: 'hiperventilacao', name: 'Hiperventilação', category: 'alteracao', x: 560, y: 390 },
    { id: 'debito_cardiaco', name: 'Débito Cardíaco', category: 'alteracao', x: 550, y: 490 },
    { id: 'fibrinogenio', name: 'Fibrinogênio', category: 'alteracao', x: 710, y: 480 },

    // Base / Plaquetograma / Coagulação
    { id: 'edemas', name: 'Edemas', category: 'alteracao', x: 420, y: 580 },
    { id: 'hipercoagulabilidade', name: 'Hipercoagulabilidade', category: 'alteracao', x: 280, y: 610 },
    { id: 'fatores_coagulacao', name: 'Fatores de Coagulação', category: 'alteracao', x: 380, y: 670 },
    { id: 'plaquetopenia', name: 'Plaquetopenia', category: 'alteracao', x: 490, y: 700 },
    { id: 'trombocitopenia_gestacional', name: 'Trombocitopenia Gestacional', category: 'alteracao', x: 710, y: 640 },
  ];

  graphLinks: GraphLink[] = [
    // Relações do Leucograma
    { source: 'leucocitos', target: 'leucocitose' },
    { source: 'leucocitos', target: 'infeccoes' },
    { source: 'basofilos', target: 'basopenia' },
    { source: 'basofilos', target: 'neutrofilos' },
    { source: 'neutrofilos', target: 'neutrofilia', directed: true },
    { source: 'eosinofilos', target: 'eosinopenia' },
    { source: 'eosinofilos', target: 'parasitoses' },
    { source: 'eosinofilos', target: 'alergia' },
    { source: 'linfocitos', target: 'linfopenia' },
    { source: 'monocitos', target: 'monocitose' },

    // Relações do Eritrograma e Anemias
    { source: 'rdw', target: 'folatos' },
    { source: 'rdw', target: 'ferro' },
    { source: 'rdw', target: 'vitb12' },
    { source: 'rdw', target: 'eritropoiese' },

    { source: 'folatos', target: 'ferro' },
    { source: 'folatos', target: 'anemia_megaloblastica' },
    { source: 'folatos', target: 'anemia_ferropriva' },

    { source: 'ferro', target: 'anemia_ferropriva' },
    { source: 'ferro', target: 'hcm' },

    { source: 'vitb12', target: 'anemia_ferropriva' },
    { source: 'vitb12', target: 'anemia_megaloblastica' },
    { source: 'vitb12', target: 'eritropoiese' },

    { source: 'eritropoiese', target: 'contagem_eritrocitos' },
    { source: 'eritropoiese', target: 'hemodiluicao' },

    { source: 'hcm', target: 'anemia_ferropriva' },
    { source: 'hcm', target: 'anemia_megaloblastica' },
    { source: 'hcm', target: 'vcm' },

    { source: 'vcm', target: 'anemia_megaloblastica' },
    { source: 'vcm', target: 'anemia_fisiologica' },

    { source: 'htc', target: 'anemia_ferropriva' },
    { source: 'htc', target: 'contagem_eritrocitos' },
    { source: 'htc', target: 'hemodiluicao' },
    { source: 'htc', target: 'anemia_fisiologica' },

    { source: 'hb', target: 'contagem_eritrocitos' },
    { source: 'hb', target: 'hemodiluicao' },
    { source: 'hb', target: 'chcm' },

    { source: 'chcm', target: 'contagem_eritrocitos' },
    { source: 'chcm', target: 'hb' },

    { source: 'hemodiluicao', target: 'anemia_fisiologica' },
    { source: 'hemodiluicao', target: 'debito_cardiaco' },
    { source: 'hemodiluicao', target: 'edemas' },
    { source: 'hiperventilacao', target: 'hemodiluicao' },

    { source: 'vhs', target: 'fibrinogenio' },

    // Relações do Plaquetograma e Coagulação
    { source: 'plaquetas', target: 'hemodiluicao' },
    { source: 'plaquetas', target: 'edemas' },
    { source: 'plaquetas', target: 'vpm' },
    { source: 'plaquetas', target: 'pdw' },
    { source: 'plaquetas', target: 'plaquetopenia' },
    { source: 'plaquetas', target: 'fatores_coagulacao' },
    { source: 'plaquetas', target: 'trombocitopenia_gestacional' },
    { source: 'hipercoagulabilidade', target: 'fatores_coagulacao' },
    { source: 'fatores_coagulacao', target: 'plaquetopenia' },
  ];

  
  chartOption: EChartsOption = {
    animationDuration: 500,
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'graph',
        layout: 'none',
        roam: true,
        scaleLimit: { min: 0.5, max: 3 },
        data: this.graphNodes.map((node) => ({
          id: node.id,
          name: node.name,
          x: node.x,
          y: node.y,
          symbol: 'circle',
          symbolSize: 24,
          itemStyle: {
            color: this.colors[node.category],
            borderColor: '#555',
            borderWidth: 1,
          },
          label: {
            show: true,
            position: 'right',
            color: '#222',
            fontSize: 12,
            fontWeight: 'bold',
          },
        })),
        links: this.graphLinks.map((link) => ({
          source: link.source,
          target: link.target,
          symbol: link.directed ? ['none', 'arrow'] : ['none', 'none'],
          lineStyle: {
            color: '#808080',
            width: 2,
            opacity: 0.85,
          },
        })),
        emphasis: {
          focus: 'adjacency',
          lineStyle: { width: 3, opacity: 1 },
          itemStyle: { borderWidth: 2 },
        },
      },
    ],
  };
  
  onNodeClick(event: ECElementEvent): void {
    // Garante que o clique foi em um nó (e não em uma linha/aresta)
    if (event.dataType !== 'node') {
      return;
    }

    const clickedData = event.data as { id?: string; name?: string };
    const node = this.graphNodes.find((n) => n.id === clickedData.id);

    if (!node) {
      return;
    }
    console.log("olha",node);
    
    // this.dialog.open(InfoNoDialogComponent, {
    //   width: '600px',
    //   autoFocus: false,
    //   panelClass: 'custom-dialog-container',
    //   data: {
    //     titulo: node.tituloModal ?? node.name,
    //     categoria: node.category,
    //     fisiologia: node.fisiologia ?? 'Informação em atualização para este índice.',
    //     gestacao: node.gestacao ?? 'Sem observações adicionais cadastradas.',
    //   },
    // });
  }

}
