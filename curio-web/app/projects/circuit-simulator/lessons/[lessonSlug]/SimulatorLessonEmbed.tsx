"use client";

import { useEffect, useState } from "react";
import {
  getProject,
  createProject,
  getEmbedUrl,
} from "@/app/lib/simulatorApi";
import {
  SIMPLE_TEST_DIAGRAM,
  SIMPLE_TEST_CODE,
} from "@/app/lib/simpleTestTemplate";
import Link from "next/link";
import { BookOpen, StickyNote, Code, CircuitBoard } from "lucide-react";

const DEFAULT_PROJECT_ID = "simple-test";
const STORAGE_PREFIX = "curio:circuit-simulator:lesson:panel:";

type Props = {
  userId: string;
  lessonTitle: string;
};

function usePanelVisibility() {
  const [visible, setVisible] = useState({
    lesson: true,
    notes: true,
    code: true,
    diagram: true,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + "visibility");
      if (raw) {
        const parsed = JSON.parse(raw);
        setVisible((v) => ({ ...v, ...parsed }));
      }
    } catch {
      // use defaults
    }
  }, []);

  const toggle = (key: keyof typeof visible) => {
    setVisible((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(
          STORAGE_PREFIX + "visibility",
          JSON.stringify(next)
        );
      } catch {
        //
      }
      return next;
    });
  };

  return { visible, toggle };
}

function useNotes(lessonSlug: string) {
  const key = STORAGE_PREFIX + "notes:" + lessonSlug;
  const [value, setValue] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) setValue(raw);
    } catch {
      //
    }
  }, [key]);

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const v = e.target.value;
    setValue(v);
    try {
      localStorage.setItem(key, v);
    } catch {
      //
    }
  };

  return { value, onChange };
}

export default function SimulatorLessonEmbed({
  userId,
  lessonTitle,
}: Props) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { visible, toggle } = usePanelVisibility();
  const notes = useNotes(lessonTitle);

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
          const msg = err instanceof Error ? err.message : String(err);
          if (!cancelled && (msg.includes("already exists") || msg.includes("allowOverwrite"))) {
            setProjectId(DEFAULT_PROJECT_ID);
          } else if (!cancelled) {
            setError(msg);
          }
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
          {error
            ? `Could not load project: ${error}`
            : "Could not load the Simple test project."}
        </p>
        <p className="text-sm text-gray-600 mb-4">
          You can create it from the simulator projects page (Create from
          template: Simple test).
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

  const codeEmbedUrl = getEmbedUrl(userId, projectId, "code");
  const diagramEmbedUrl = getEmbedUrl(userId, projectId, "diagram");

  return (
    <div className="flex-1 flex flex-col min-h-0 w-full overflow-hidden">
      {/* Toggle buttons */}
      <div className="flex flex-wrap gap-2 p-2 border-b border-gray-200 bg-gray-50 shrink-0">
        <button
          type="button"
          onClick={() => toggle("lesson")}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            visible.lesson
              ? "bg-sky-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Lesson
        </button>
        <button
          type="button"
          onClick={() => toggle("notes")}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            visible.notes
              ? "bg-sky-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <StickyNote className="w-4 h-4" />
          Notes
        </button>
        <button
          type="button"
          onClick={() => toggle("code")}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            visible.code
              ? "bg-sky-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <Code className="w-4 h-4" />
          Code editor
        </button>
        <button
          type="button"
          onClick={() => toggle("diagram")}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            visible.diagram
              ? "bg-sky-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <CircuitBoard className="w-4 h-4" />
          Visual circuit
        </button>
      </div>

      {/* Panels grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2 p-2 min-h-0 overflow-auto">
        {visible.lesson && (
          <div className="border border-gray-200 rounded-lg bg-white overflow-hidden flex flex-col min-h-[280px]">
            <div className="px-3 py-2 border-b border-gray-200 font-medium text-gray-800 bg-gray-50">
              Lesson
            </div>
            <div className="flex-1 overflow-auto p-4 text-gray-700 text-sm">
              <p className="mb-2">
                This lesson uses the Curio circuit simulator. Use the buttons
                above to show or hide the Lesson, Notes, Code editor, and
                Visual circuit panels.
              </p>
              <p>
                In the <strong>Code editor</strong> panel you can edit code and
                run it. In the <strong>Visual circuit</strong> panel you can see
                the circuit diagram. Your project is saved to your account.
              </p>
            </div>
          </div>
        )}
        {visible.notes && (
          <div className="border border-gray-200 rounded-lg bg-white overflow-hidden flex flex-col min-h-[280px]">
            <div className="px-3 py-2 border-b border-gray-200 font-medium text-gray-800 bg-gray-50">
              Notes
            </div>
            <textarea
              value={notes.value}
              onChange={notes.onChange}
              placeholder="Your notes for this lesson…"
              className="flex-1 w-full p-3 text-sm resize-none border-0 focus:ring-0 focus:outline-none min-h-[200px]"
            />
          </div>
        )}
        {visible.code && (
          <div className="border border-gray-200 rounded-lg bg-white overflow-hidden flex flex-col min-h-[280px]">
            <div className="px-3 py-2 border-b border-gray-200 font-medium text-gray-800 bg-gray-50">
              Code editor
            </div>
            <div className="flex-1 min-h-0">
              <iframe
                title="Simulator: Code editor"
                src={codeEmbedUrl}
                className="w-full h-full min-h-[240px] border-0"
              />
            </div>
          </div>
        )}
        {visible.diagram && (
          <div className="border border-gray-200 rounded-lg bg-white overflow-hidden flex flex-col min-h-[280px]">
            <div className="px-3 py-2 border-b border-gray-200 font-medium text-gray-800 bg-gray-50">
              Visual circuit
            </div>
            <div className="flex-1 min-h-0">
              <iframe
                title="Simulator: Visual circuit"
                src={diagramEmbedUrl}
                className="w-full h-full min-h-[240px] border-0"
              />
            </div>
          </div>
        )}
        {!visible.lesson && !visible.notes && !visible.code && !visible.diagram && (
          <div className="col-span-2 flex items-center justify-center text-gray-500 p-8">
            Turn on at least one panel (Lesson, Notes, Code editor, or Visual
            circuit) using the buttons above.
          </div>
        )}
      </div>
    </div>
  );
}
