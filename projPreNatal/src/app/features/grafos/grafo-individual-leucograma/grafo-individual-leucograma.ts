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
  selector: 'app-grafo-individual-leucograma',
  styleUrl: './grafo-individual-leucograma.css',
  templateUrl: './grafo-individual-leucograma.html',
  providers: [provideEchartsCore({ echarts })],
})
export class GrafoIndividualLeucograma {

 constructor(private dialog:MatDialog){}

   private readonly colors: Record<GraphCategory, string> = {
      eritrograma: '#D94B43',
      leucograma: '#3988D5',
      plaquetograma: '#E9BF3C',
      alteracao: '#A0A0A0',
    };
        
    graphNodes: GraphNode[] = [
  // ========================
  // LEUCOGRAMA (Azul)
  // ========================
  { id: 'leucocitos', name: 'Leucócitos', category: 'leucograma', x: 470, y: 110 },
  { id: 'basofilos', name: 'Basófilos', category: 'leucograma', x: 240, y: 310 },
  { id: 'neutrofilos', name: 'Neutrófilos', category: 'leucograma', x: 490, y: 320 },
  { id: 'eosinofilos', name: 'Eosinófilos', category: 'leucograma', x: 700, y: 370 },
  { id: 'linfocitos', name: 'Linfócitos', category: 'leucograma', x: 640, y: 590 },
  { id: 'monocitos', name: 'Monócitos', category: 'leucograma', x: 350, y: 610 },

  // ========================
  // ALTERAÇÕES (Cinza)
  // ========================
  { id: 'leucocitose', name: 'Leucocitose', category: 'alteracao', x: 290, y: 140 },
  { id: 'infeccoes', name: 'Infecções', category: 'alteracao', x: 630, y: 140 },
  { id: 'neutrofilia', name: 'Neutrofilia', category: 'alteracao', x: 770, y: 240 },
  { id: 'basopenia', name: 'Basopenia', category: 'alteracao', x: 190, y: 470 },
  { id: 'eosinopenia', name: 'Eosinopenia', category: 'alteracao', x: 800, y: 460 },
  { id: 'alergia', name: 'Alergia', category: 'alteracao', x: 720, y: 510 },
  { id: 'parasitoses', name: 'Parasitoses', category: 'alteracao', x: 490, y: 500 },
  { id: 'linfopenia', name: 'Linfopenia', category: 'alteracao', x: 520, y: 720 },
  { id: 'monocitose', name: 'Monocitose', category: 'alteracao', x: 250, y: 710 },
];
    graphLinks: GraphLink[] = [
      // Leucócitos
      { source: 'leucocitos', target: 'leucocitose' },
      { source: 'leucocitos', target: 'infeccoes' },

      // Basófilos
      { source: 'basofilos', target: 'basopenia' },
      { source: 'basofilos', target: 'neutrofilos' },

      // Neutrófilos
      { source: 'neutrofilos', target: 'infeccoes' },
      { source: 'neutrofilos', target: 'neutrofilia', directed: true },

      // Eosinófilos
      { source: 'eosinofilos', target: 'eosinopenia' },
      { source: 'eosinofilos', target: 'parasitoses' },
      { source: 'eosinofilos', target: 'alergia' },

      // Linfócitos e Monócitos
      { source: 'linfocitos', target: 'linfopenia' },
      { source: 'monocitos', target: 'monocitose' },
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
      const estrategias = estrategiaGrafos.find(item=>item.serie === node?.category)
  
      if (!node || node.category === 'alteracao') {
        return;
      }
      console.log("olha",node,estrategias);
      
      this.dialog.open(DialogPreNatal, {
        width: '600px',
        autoFocus: false,
        data: {
          titulo:  node.name,
          categoria: node.category,
          estrategias: estrategias?.estrategias
        },
      });
    }

}
