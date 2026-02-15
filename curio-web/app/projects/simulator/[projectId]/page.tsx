import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getProject, getEmbedUrl } from "@/app/lib/simulatorApi";

type Props = { params: Promise<{ projectId: string }> };

export default async function SimulatorProjectPage({ params }: Props) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const { projectId } = await params;
  let project;
  try {
    project = await getProject(userId, projectId);
  } catch {
    notFound();
  }

  const embedUrl = getEmbedUrl(userId, projectId);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-gray-200 px-4 py-3 flex items-center justify-between bg-white">
        <div className="flex items-center gap-4">
          <Link
            href="/projects/simulator"
            className="text-sky-600 hover:text-sky-700 font-medium"
          >
            ← Simulator projects
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">
            {project.name || project.id}
          </h1>
        </div>
        <a
          href={embedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 bg-sky-600 text-white text-sm rounded-lg hover:bg-sky-700"
        >
          Open in simulator (new tab)
        </a>
      </header>
      <div className="flex-1 flex flex-col min-h-0">
        <iframe
          title={`Simulator: ${project.id}`}
          src={embedUrl}
          className="flex-1 w-full border-0 min-h-[400px]"
        />
      </div>
    </div>
  );
}
