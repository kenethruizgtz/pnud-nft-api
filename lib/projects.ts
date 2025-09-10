// Tipos del proyecto (tu esquema)
export type Project = {
  project_id: string;
  name: string;
  category: string;
  region: string;
  organization: { name: string; verified: boolean };
  funding: {
    goal_usd: number;
    raised_usd: number;
    percentage_completed: number;
    token_price_usd: number;
    tokens_available: number;
    investors: number;
    start_date: string;   // ISO: "2025-09-01"
    end_date: string;     // ISO
  };
  impact: {
    co2_compensated_tons: number;
    species_protected: number;
    communities_benefited: number;
    local_jobs_created: number;
  };
  roadmap: Array<{ milestone: string; date: string; status: string }>;
  updates: Array<{ date: string; title: string; details: string }>;
  description: string;
  // (opcional) imagen y url pública para metadata
  image_url?: string;
  external_url?: string;
};

// Demo DB
export const PROJECTS: Record<number, Project> = {
  1: {
    project_id: "1",
    name: "Bosque Vivo",
    category: "Reforestación",
    region: "LATAM",
    organization: { name: "Fundación Verde", verified: true },
    funding: {
      goal_usd: 250000,
      raised_usd: 78000,
      percentage_completed: 31.2,
      token_price_usd: 2,
      tokens_available: 86100,
      investors: 412,
      start_date: "2025-08-01",
      end_date: "2026-02-01"
    },
    impact: {
      co2_compensated_tons: 1340,
      species_protected: 28,
      communities_benefited: 6,
      local_jobs_created: 24
    },
    roadmap: [
      { milestone: "Fase 1: Viveros", date: "2025-09-15", status: "completed" },
      { milestone: "Fase 2: Siembra", date: "2025-11-30", status: "in_progress" }
    ],
    updates: [
      { date: "2025-09-01", title: "Terreno asegurado", details: "Contrato firmado con municipalidad." }
    ],
    description: "Proyecto de reforestación con enfoque en restauración de cuencas.",
    image_url: "https://example.com/images/proj-001.png",
    external_url: "https://example.com/projects/1"
  },
  2: {
    project_id: "2",
    name: "Océano Limpio",
    category: "Conservación Marina",
    region: "Caribe",
    organization: { name: "Blue Ocean Foundation", verified: true },
    funding: {
      goal_usd: 180000,
      raised_usd: 95000,
      percentage_completed: 52.8,
      token_price_usd: 1.5,
      tokens_available: 120000,
      investors: 280,
      start_date: "2025-07-01",
      end_date: "2025-12-31"
    },
    impact: {
      co2_compensated_tons: 2100,
      species_protected: 45,
      communities_benefited: 12,
      local_jobs_created: 18
    },
    roadmap: [
      { milestone: "Fase 1: Limpieza costera", date: "2025-08-15", status: "completed" },
      { milestone: "Fase 2: Monitoreo", date: "2025-10-01", status: "in_progress" },
      { milestone: "Fase 3: Educación", date: "2025-12-01", status: "pending" }
    ],
    updates: [
      { date: "2025-09-15", title: "Primera limpieza exitosa", details: "Se recolectaron 2.5 toneladas de plástico." },
      { date: "2025-08-20", title: "Equipos instalados", details: "Sistema de monitoreo de calidad del agua operativo." }
    ],
    description: "Iniciativa para limpiar y proteger los ecosistemas marinos del Caribe.",
    image_url: "https://example.com/images/proj-002.png",
    external_url: "https://example.com/projects/2"
  }
};

// Helper: ISO → Unix seconds (para display_type:"date" de OpenSea)
export const toUnix = (iso?: string) =>
  iso ? Math.floor(new Date(iso).getTime() / 1000) : undefined;
