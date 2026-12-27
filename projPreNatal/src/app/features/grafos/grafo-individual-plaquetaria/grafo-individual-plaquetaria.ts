import { Component } from '@angular/core';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { GraphChart } from 'echarts/charts';
import { TooltipComponent, TitleComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { ECElementEvent, EChartsOption } from 'echarts';
import { ButtonPreNatal } from '../../../shared/components/button-pre-natal/button-pre-natal';
import { MatDialog } from '@angular/material/dialog';
import { DialogPreNatal } from '../../../shared/components/dialog-pre-natal/dialog-pre-natal';
import { estrategiaGrafos } from '../../mocks/hemograma.mock';
import { RouterLink } from '@angular/router';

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
  imports: [NgxEchartsDirective, ButtonPreNatal,RouterLink],
  selector: 'app-grafo-individual-plaquetaria',
  styleUrl: './grafo-individual-plaquetaria.css',
  templateUrl: './grafo-individual-plaquetaria.html',
  providers: [provideEchartsCore({ echarts })],
})
export class GrafoIndividualPlaquetaria {

  constructor(private dialog: MatDialog) { }

  private readonly colors: Record<GraphCategory, string> = {
    eritrograma: '#D94B43',
    leucograma: '#3988D5',
    plaquetograma: '#E9BF3C',
    alteracao: '#A0A0A0',
  };

  graphNodes: GraphNode[] = [
    // ========================
    // PLAQUETOGRAMA (Amarelo)
    // ========================
    { id: 'plaquetas', name: 'Plaquetas', category: 'plaquetograma', x: 490, y: 380 },
    { id: 'vpm', name: 'VPM', category: 'plaquetograma', x: 760, y: 300 },
    { id: 'pdw', name: 'PDW', category: 'plaquetograma', x: 640, y: 660 },

    // ========================
    // ALTERAÇÕES (Cinza)
    // ========================
    { id: 'hemodiluicao', name: 'Hemodiluição', category: 'alteracao', x: 470, y: 110 },
    { id: 'edemas', name: 'Edemas', category: 'alteracao', x: 260, y: 210 },
    { id: 'hipercoagulabilidade', name: 'Hipercoagulabilidade', category: 'alteracao', x: 200, y: 420 },
    { id: 'fatores_coagulacao', name: 'Fatores de Coagulação', category: 'alteracao', x: 290, y: 600 },
    { id: 'plaquetopenia', name: 'Plaquetopenia', category: 'alteracao', x: 470, y: 720 },
    { id: 'trombocitopenia_gestacional', name: 'Trombocitopenia Gestacional', category: 'alteracao', x: 730, y: 500 },
  ];

  graphLinks: GraphLink[] = [
    // Plaquetas e índices plaquetários
    { source: 'plaquetas', target: 'vpm' },
    { source: 'plaquetas', target: 'pdw' },

    // Alterações associadas
    { source: 'plaquetas', target: 'hemodiluicao' },
    { source: 'plaquetas', target: 'edemas' },
    { source: 'plaquetas', target: 'fatores_coagulacao' },
    { source: 'plaquetas', target: 'plaquetopenia' },
    { source: 'plaquetas', target: 'trombocitopenia_gestacional' },

    // Coagulação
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
    const estrategias = estrategiaGrafos.find(item => item.serie === node?.category)

    if (!node || node.category === 'alteracao') {
      return;
    }
    console.log("olha", node, estrategias);

    this.dialog.open(DialogPreNatal, {
      width: '600px',
      autoFocus: false,
      data: {
        titulo: node.name,
        categoria: node.category,
        estrategias: estrategias?.estrategias
      },
    });
  }
}
