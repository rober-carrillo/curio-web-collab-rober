/**
 * Client for the simulator (dev-platform) project API.
 * Set NEXT_PUBLIC_SIMULATOR_API_URL and optionally NEXT_PUBLIC_SIMULATOR_ORIGIN in .env.local.
 */

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_SIMULATOR_API_URL || 'https://dev-platform-eight.vercel.app/api';
const getOrigin = () =>
  process.env.NEXT_PUBLIC_SIMULATOR_ORIGIN || 'https://dev-platform-eight.vercel.app';

export type ProjectSummary = {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type ProjectDetail = {
  id: string;
  userId: string;
  name: string;
  hasDiagram: boolean;
  hasCode: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateProjectBody = {
  projectId: string;
  name?: string;
  diagram?: unknown;
  code?: string;
};

async function handleResponse<T>(res: Response, asJson = true): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    let message = text;
    try {
      const j = JSON.parse(text);
      if (j.error || j.message) message = j.error || j.message;
    } catch {
      // use text as message
    }
    throw new Error(message || `HTTP ${res.status}`);
  }
  if (asJson) return res.json() as Promise<T>;
  return res.text() as Promise<T>;
}

export async function listProjects(userId: string): Promise<{ projects: ProjectSummary[] }> {
  const res = await fetch(`${getBaseUrl()}/projects/${encodeURIComponent(userId)}`);
  return handleResponse(res);
}

export async function getProject(
  userId: string,
  projectId: string
): Promise<ProjectDetail> {
  const res = await fetch(
    `${getBaseUrl()}/projects/${encodeURIComponent(userId)}/${encodeURIComponent(projectId)}`
  );
  return handleResponse(res);
}

export async function createProject(
  userId: string,
  body: CreateProjectBody
): Promise<ProjectSummary & { diagramUrl?: string; codeUrl?: string }> {
  const res = await fetch(`${getBaseUrl()}/projects/${encodeURIComponent(userId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return handleResponse(res);
}

export async function getDiagram(
  userId: string,
  projectId: string
): Promise<unknown> {
  const res = await fetch(
    `${getBaseUrl()}/projects/${encodeURIComponent(userId)}/${encodeURIComponent(projectId)}/diagram`
  );
  return handleResponse(res);
}

export async function getCode(
  userId: string,
  projectId: string
): Promise<string> {
  const res = await fetch(
    `${getBaseUrl()}/projects/${encodeURIComponent(userId)}/${encodeURIComponent(projectId)}/code`
  );
  return handleResponse(res, false);
}

export async function saveDiagram(
  userId: string,
  projectId: string,
  diagram: unknown
): Promise<{ url: string; message: string }> {
  const res = await fetch(
    `${getBaseUrl()}/projects/${encodeURIComponent(userId)}/${encodeURIComponent(projectId)}/diagram`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(diagram),
    }
  );
  return handleResponse(res);
}

export async function saveCode(
  userId: string,
  projectId: string,
  code: string
): Promise<{ url: string; message: string }> {
  const res = await fetch(
    `${getBaseUrl()}/projects/${encodeURIComponent(userId)}/${encodeURIComponent(projectId)}/code`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'text/plain' },
      body: code,
    }
  );
  return handleResponse(res);
}

export type EmbedView = 'full' | 'code' | 'diagram';

export function getEmbedUrl(
  userId: string,
  projectId: string,
  view?: EmbedView
): string {
  const params = new URLSearchParams({
    userId,
    projectId,
  });
  if (view && view !== 'full') params.set('view', view);
  return `${getOrigin()}/api/simulator/embed?${params.toString()}`;
}
