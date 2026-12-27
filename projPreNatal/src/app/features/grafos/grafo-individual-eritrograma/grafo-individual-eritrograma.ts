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
  selector: 'app-grafo-individual-eritrograma',
  styleUrl: './grafo-individual-eritrograma.css',
  templateUrl: './grafo-individual-eritrograma.html',
  providers: [provideEchartsCore({ echarts })],
})
export class GrafoIndividualEritrograma {

  constructor(private dialog:MatDialog){}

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
  { id: 'hcm', name: 'HCM', category: 'eritrograma', x: 350, y: 120 },
  { id: 'vhs', name: 'VHS', category: 'eritrograma', x: 560, y: 110 },
  { id: 'hb', name: 'Hb', category: 'eritrograma', x: 620, y: 240 },
  { id: 'eritrocitos', name: 'Eritrócitos', category: 'eritrograma', x: 810, y: 340 },
  { id: 'chcm', name: 'CHCM', category: 'eritrograma', x: 680, y: 490 },
  { id: 'vcm', name: 'VCM', category: 'eritrograma', x: 760, y: 690 },
  { id: 'htc', name: 'Htc', category: 'eritrograma', x: 470, y: 740 },
  { id: 'rdw', name: 'RDW', category: 'eritrograma', x: 310, y: 650 },

  // ========================
  // ALTERAÇÕES (Cinza)
  // ========================
  { id: 'fibrinogenio', name: 'Fibrinogênio', category: 'alteracao', x: 470, y: 60 },
  { id: 'ferro', name: 'Ferro', category: 'alteracao', x: 520, y: 190 },
  { id: 'anemia_fisiologica', name: 'Anemia Fisiológica', category: 'alteracao', x: 730, y: 190 },
  { id: 'anemia_megaloblastica', name: 'Anemia megaloblástica', category: 'alteracao', x: 220, y: 220 },
  { id: 'debito_cardiaco', name: 'Débito Cardíaco', category: 'alteracao', x: 210, y: 380 },
  { id: 'hemodiluicao', name: 'Hemodiluição', category: 'alteracao', x: 510, y: 400 },
  { id: 'hiperventilacao', name: 'Hiperventilação', category: 'alteracao', x: 800, y: 480 },
  { id: 'vitb12', name: 'Vit B12', category: 'alteracao', x: 240, y: 490 },
  { id: 'folatos', name: 'Folatos', category: 'alteracao', x: 450, y: 560 },
  { id: 'anemia_ferropriva', name: 'Anemia Ferropriva', category: 'alteracao', x: 640, y: 580 },
  { id: 'eritropoiese', name: 'Eritropoiese', category: 'alteracao', x: 160, y: 610 },
  { id: 'edemas', name: 'Edemas', category: 'alteracao', x: 590, y: 680 },
];

graphLinks: GraphLink[] = [
  // Fibrinogênio e VHS
  { source: 'fibrinogenio', target: 'vhs' },

  // HCM
  { source: 'hcm', target: 'anemia_fisiologica' },
  { source: 'hcm', target: 'anemia_megaloblastica' },
  { source: 'hcm', target: 'anemia_ferropriva' },
  { source: 'hcm', target: 'ferro' },
  { source: 'hcm', target: 'vitb12' },
  { source: 'hcm', target: 'folatos' },

  // Ferro
  { source: 'ferro', target: 'anemia_ferropriva' },
  { source: 'ferro', target: 'chcm' },

  // Anemia Fisiológica
  { source: 'anemia_fisiologica', target: 'hemodiluicao' },
  { source: 'anemia_fisiologica', target: 'htc' },

  // Anemia Megaloblástica
  { source: 'anemia_megaloblastica', target: 'hemodiluicao' },
  { source: 'anemia_megaloblastica', target: 'folatos' },
  { source: 'anemia_megaloblastica', target: 'vcm' },

  // Hemodiluição
  { source: 'hemodiluicao', target: 'debito_cardiaco' },
  { source: 'hemodiluicao', target: 'hiperventilacao' },
  { source: 'hemodiluicao', target: 'eritrocitos' },
  { source: 'hemodiluicao', target: 'hb' },
  { source: 'hemodiluicao', target: 'htc' },
  { source: 'hemodiluicao', target: 'edemas' },

  // Eritrócitos
  { source: 'eritrocitos', target: 'eritropoiese' },
  { source: 'eritrocitos', target: 'chcm' },
  {source: 'eritrocitos' , target:'vhs'},

  // Vit B12 e Folatos
  { source: 'vitb12', target: 'eritropoiese' },
  { source: 'vitb12', target: 'rdw' },
  { source: 'folatos', target: 'eritropoiese' },
  { source: 'folatos', target: 'htc' },

  // Anemia Ferropriva e VCM
  { source: 'anemia_ferropriva', target: 'htc' },
  { source: 'anemia_ferropriva', target: 'vcm' },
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
