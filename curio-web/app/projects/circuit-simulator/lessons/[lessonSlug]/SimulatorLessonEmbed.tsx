"use client";

import { useEffect, useState } from "react";
import { getProject, createProject, getEmbedUrl } from "@/app/lib/simulatorApi";
import { SIMPLE_TEST_DIAGRAM, SIMPLE_TEST_CODE } from "@/app/lib/simpleTestTemplate";
import Link from "next/link";

const DEFAULT_PROJECT_ID = "simple-test";

type Props = {
  userId: string;
  lessonTitle: string;
};

export default function SimulatorLessonEmbed({ userId, lessonTitle }: Props) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function ensureProject() {
      try {
        await getProject(userId, DEFAULT_PROJECT_ID);
        if (!cancelled) setProjectId(DEFAULT_PROJECT_ID);
      } catch {
        try {
          await createProject(userId, {
            projectId: DEFAULT_PROJECT_ID,
            name: "Simple test",
            diagram: SIMPLE_TEST_DIAGRAM,
            code: SIMPLE_TEST_CODE,
          });
          if (!cancelled) setProjectId(DEFAULT_PROJECT_ID);
        } catch (err) {
          if (!cancelled) setError(err instanceof Error ? err.message : String(err));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    ensureProject();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center flex-1 min-h-[400px] text-gray-500">
        Loading simulator…
      </div>
    );
  }

  if (error || !projectId) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 min-h-[400px] p-6 text-center">
        <p className="text-gray-700 mb-2">
          {error ? `Could not load project: ${error}` : "Could not load the Simple test project."}
        </p>
        <p className="text-sm text-gray-600 mb-4">
          You can create it from the simulator projects page (Create from template: Simple test).
        </p>
        <Link
          href="/projects/simulator"
          className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 font-medium"
        >
          Open simulator projects
        </Link>
      </div>
    );
  }

  const embedUrl = getEmbedUrl(userId, projectId);

  return (
    <div className="flex-1 flex flex-col min-h-0 w-full">
      <iframe
        title={`Simulator: ${lessonTitle}`}
        src={embedUrl}
        className="flex-1 w-full border-0 min-h-[400px]"
      />
    </div>
  );
}
