import type { NextApiRequest, NextApiResponse } from "next";
import { PROJECTS } from "../../../lib/projects";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const projectId = id ? parseInt(String(id), 10) : undefined;
  const project = projectId ? PROJECTS[projectId] : undefined;

  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }

  // Cache opcional (ajústalo a tus necesidades)
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=600");
  return res.status(200).json(project);
}
