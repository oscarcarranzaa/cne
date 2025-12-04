export interface CNETYPE {
  fecha_corte: string;
  candidatos: Candidato[];
}

export interface Candidato {
  cddto_codigo: string;
  cddto_nombres: string;
  cddto_apellidos: string;
  parpo_id: string;
  parpo_nombre: string;
  parpo_color: string;
  parpo_link_logo: string;
  cddto_link_logo: string;
  votos: number;
  integrantes: any[];
  parpo_id_int: number;
}
