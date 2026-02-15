import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import SimulatorLessonEmbed from "./SimulatorLessonEmbed";

type PageProps = {
  params: Promise<{ lessonSlug: string }>;
};

function titleizeSlug(s: string) {
  return (s || "")
    .split("/")
    .pop()
    ?.replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase()) ?? "";
}

export default async function CircuitSimulatorLessonPage({ params }: PageProps) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const { lessonSlug } = await params;
  const lessonTitle = titleizeSlug(lessonSlug);
  const projectTitle = "Simple circuit project";

  const Header = (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        borderBottom: "1px solid #e5e7eb",
        background: "white",
      }}
    >
      <div
        style={{
          maxWidth: 1600,
          margin: "0 auto",
          padding: "5px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Link
            href="/projects/circuit-simulator/intro"
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 10,
              padding: "6px 12px",
              fontSize: 14,
              background: "white",
              display: "inline-block",
              textDecoration: "none",
              color: "#111827",
            }}
          >
            Back
          </Link>
          <div style={{ display: "flex", flexDirection: "row", gap: 13 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>
              {lessonTitle}
            </div>
            <div style={{ fontSize: 13, color: "#6b7280" }}>
              {projectTitle}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        height: "100vh",
        background: "white",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {Header}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          overflow: "hidden",
          margin: "0 auto",
          width: "100%",
          minWidth: 890,
          padding: 0,
        }}
      >
        <SimulatorLessonEmbed userId={userId} lessonTitle={lessonTitle} />
      </main>
    </div>
  );
}
