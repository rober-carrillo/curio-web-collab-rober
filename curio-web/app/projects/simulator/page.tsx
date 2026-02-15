"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  listProjects,
  createProject,
  type ProjectSummary,
} from "@/app/lib/simulatorApi";

export default function SimulatorProjectsPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");

  const userId = user?.id ?? null;

  useEffect(() => {
    if (!userId) {
      if (isLoaded) setLoading(false);
      return;
    }
    let cancelled = false;
    listProjects(userId)
      .then((data) => {
        if (!cancelled) setProjects(data.projects || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [userId, isLoaded]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !newName.trim()) return;
    const projectId = newName.trim().toLowerCase().replace(/\s+/g, "-");
    if (!projectId) return;
    setCreating(true);
    try {
      await createProject(userId, { projectId, name: newName.trim() });
      setNewName("");
      router.push(`/projects/simulator/${encodeURIComponent(projectId)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setCreating(false);
    }
  };

  if (!isLoaded || (isLoaded && !userId)) {
    return (
      <div className="min-h-screen p-6">
        <p className="text-gray-600">Sign in to view simulator projects.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/projects"
          className="text-sky-600 hover:text-sky-700 font-medium"
        >
          ← Projects
        </Link>
      </div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-2">
        Simulator projects
      </h1>
      <p className="text-gray-600 mb-6">
        Create and open Arduino simulator projects stored in the cloud.
      </p>

      <form onSubmit={handleCreate} className="flex gap-2 mb-8">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New project name"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
          disabled={creating}
        />
        <button
          type="submit"
          disabled={creating || !newName.trim()}
          className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 disabled:opacity-50"
        >
          {creating ? "Creating…" : "New project"}
        </button>
      </form>

      {error && (
        <p className="text-red-600 mb-4" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-gray-500">Loading projects…</p>
      ) : projects.length === 0 ? (
        <p className="text-gray-500">No projects yet. Create one above.</p>
      ) : (
        <ul className="space-y-2">
          {projects.map((p) => (
            <li key={p.id}>
              <Link
                href={`/projects/simulator/${encodeURIComponent(p.id)}`}
                className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <span className="font-medium text-gray-900">{p.name || p.id}</span>
                <span className="text-gray-500 text-sm ml-2">{p.id}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
