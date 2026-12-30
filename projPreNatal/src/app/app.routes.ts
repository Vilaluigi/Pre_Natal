import { Routes } from "@angular/router";
import { WelcomePreNatal } from "./features/welcome/welcome-pre-natal/welcome-pre-natal";


export const routes: Routes = [
    {
        path: '',
        redirectTo:"welcome",
        pathMatch:'full'
    },
    {
        path:'welcome',
        component: WelcomePreNatal
    },
    {
        path:'infoStudent',
        loadComponent:()=> import("./features/welcome/info-student-pre-natal/info-student-pre-natal").then(m =>m.InfoStudentPreNatal)
    },
    {
        path:'MaisInfoPreNatal',
        loadComponent:()=> import('./features/welcome/mais-info-pre-natal/mais-info-pre-natal').then(m=>m.MaisInfoPreNatal)
    },
    {
        path:'',
        loadComponent:()=>import("./shared/components/main-layout-pre-natal/main-layout-pre-natal").then(m=>m.MainLayoutPreNatal),
        children:[
            {
                path:"home",
                loadComponent:()=>import("./features/home/home-pre-natal/home-pre-natal").then(m=>m.HomePreNatal)
            },
            {
                path:"homeHemograma",
                loadComponent:()=> import('./features/home/home-hemograma-pre-natal/home-hemograma-pre-natal').then(m=>m.HomeHemogramaPreNatal)  
            },
            {
                path:"analiseEritrograma",
                loadComponent:()=> import('./features/analiseInd/analise-individual-eritrograma-pre-natal/analise-individual-eritrograma-pre-natal').then(m=>m.AnaliseIndividualEritrogramaPreNatal)
            },
            {
                path:"analiseLeucograma",
                loadComponent:()=> import('./features/analiseInd/analise-individual-leucograma-pre-natal/analise-individual-leucograma-pre-natal').then(m=>m.AnaliseIndividualLeucogramaPreNatal),
            },
            {
                path:"analisePlaquetaria",
                loadComponent: ()=> import('./features/analiseInd/analise-individual-plaquetaria-pre-natal/analise-individual-plaquetaria').then(m=>m.AnaliseIndividualPlaquetaria)
            },
            {
                path:"grafoHemograma",
                loadComponent: ()=> import('./features/grafos/grafo-pre-natal/grafo-pre-natal').then(m=>m.GrafoPreNatal)
            },
            {
                path:'grafoEritrograma',
                loadComponent: ()=> import('./features/grafos/grafo-individual-eritrograma/grafo-individual-eritrograma').then(m=>m.GrafoIndividualEritrograma)
            },
            {
                path:'grafoLeucograma',
                loadComponent:()=>import('./features/grafos/grafo-individual-leucograma/grafo-individual-leucograma').then(m=>m.GrafoIndividualLeucograma)
            },
            {
                path:'grafoPlaquetaria',
                loadComponent:()=>import('./features/grafos/grafo-individual-plaquetaria/grafo-individual-plaquetaria').then(m=>m.GrafoIndividualPlaquetaria)
            },
            {
                path:'condutasEritrograma',
                loadComponent:()=> import('./features/condutas/condutas-eritrograma/condutas-eritrograma').then(m=>m.CondutasEritrograma)
            },
        ]
    }
];
