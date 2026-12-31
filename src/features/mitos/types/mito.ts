export type Mito = {
    id: number;
    afirmacao: string;
    veredito: "verdadeiro" | "falso" | "enganoso" | "depende" | "evidencia insuficiente";
    explicacao: string; 
    taticaUsada: string;
    fonte: string;
    url: string;
    dataRevisao: string;
}