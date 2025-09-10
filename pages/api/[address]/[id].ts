import type { NextApiRequest, NextApiResponse } from "next";
import { PROJECTS, toUnix, Project } from "../../../lib/projects";

// Mapea tu Project → Metadata OpenSea
function toOpenSeaMetadata(p: Project) {
  const latestUpdate = p.updates?.[0];

  const attrs: Array<Record<string, any>> = [
    { trait_type: "Category", value: p.category },
    { trait_type: "Region", value: p.region },
    { trait_type: "Org", value: p.organization.name },
    { trait_type: "Org Verified", value: p.organization.verified ? "yes" : "no" },

    { trait_type: "Goal (USD)", value: p.funding.goal_usd, display_type: "number" },
    { trait_type: "Raised (USD)", value: p.funding.raised_usd, display_type: "number" },
    { trait_type: "Completion (%)", value: p.funding.percentage_completed, display_type: "number" },
    { trait_type: "Token Price (USD)", value: p.funding.token_price_usd, display_type: "number" },
    { trait_type: "Tokens Available", value: p.funding.tokens_available, display_type: "number" },
    { trait_type: "Investors", value: p.funding.investors, display_type: "number" },
    ...(p.funding.start_date ? [{ trait_type: "Start", value: toUnix(p.funding.start_date), display_type: "date" as const }] : []),
    ...(p.funding.end_date ? [{ trait_type: "End", value: toUnix(p.funding.end_date), display_type: "date" as const }] : []),

    { trait_type: "CO₂ (t) compensated", value: p.impact.co2_compensated_tons, display_type: "number" },
    { trait_type: "Species protected", value: p.impact.species_protected, display_type: "number" },
    { trait_type: "Communities benefited", value: p.impact.communities_benefited, display_type: "number" },
    { trait_type: "Local jobs created", value: p.impact.local_jobs_created, display_type: "number" },

    // Extras útiles
    { trait_type: "Roadmap items", value: p.roadmap?.length ?? 0, display_type: "number" },
    ...(latestUpdate ? [{ trait_type: "Last update", value: toUnix(latestUpdate.date), display_type: "date" as const }] : [])
  ];

  return {
    // Campos estándar OpenSea
    name: p.name,
    description: p.description,
    image: p.image_url ?? "https://example.com/placeholder.png", // PNG/JPG/SVG/IPFS/Arweave
    external_url: p.external_url ?? `https://example.com/projects/${p.project_id}`,
    // Opcionales adicionales si quieres:
    // animation_url, background_color, youtube_url, etc.

    // Rasgos/traits
    attributes: attrs
  };
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { address, id } = req.query;

  // Validar que tenemos tanto address como id
  if (!address || !id) {
    return res.status(400).json({ 
      error: "Missing required parameters", 
      message: "Both address and id are required. Use format: /api/[address]/[id]" 
    });
  }

  // Convertir ID a número y buscar el proyecto
  const projectId = parseInt(String(id), 10);
  const project = PROJECTS[projectId];

  if (!project) {
    return res.status(404).json({ 
      error: "Metadata not found",
      message: `No project found with id: ${id}` 
    });
  }

  // Generar metadata en formato OpenSea
  const metadata = toOpenSeaMetadata(project);

  // Headers para cache (OpenSea suele cachear agresivamente)
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=600, stale-while-revalidate=3600");
  res.setHeader("Content-Type", "application/json");
  
  return res.status(200).json(metadata);
}
