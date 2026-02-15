import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "../../components/ui/button";

/**
 * Project detail page for "Circuit simulator" – same flow as FocusBoard:
 * detail → intro → lesson. Lesson uses Curio simulator (not Wokwi).
 */
export default async function CircuitSimulatorProjectPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/projects"
            className="text-sky-600 hover:text-sky-700 font-medium"
          >
            ← Back to Projects
          </Link>
        </div>
      </div>

      <div className="bg-gradient-to-br from-sky-800 to-indigo-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-2xl">
            <span className="text-xs px-3 py-1 bg-white/20 rounded-full">
              Circuit simulator
            </span>
            <h1 className="text-4xl font-semibold mt-4 mb-4">
              Simple circuit project
            </h1>
            <p className="text-lg text-indigo-100 mb-6">
              Create and edit circuits in the browser. Your diagrams and
              code are saved to your account. Use the Curio circuit simulator
              so you can pick up where you left off on any device.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/projects/circuit-simulator/intro">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-indigo-900 hover:bg-gray-100"
                >
                  Start Learning
                </Button>
              </Link>
              <Link href="/projects/simulator">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-indigo-900 hover:bg-white/10 hover:text-white"
                >
                  Open simulator projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            How it works
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Start Learning to follow the guided path (intro then lesson with simulator).</li>
            <li>Or open simulator projects to create or open a project and edit diagram and code.</li>
            <li>Your work is saved to your account; continue on any device.</li>
          </ul>
          <Link
            href="/projects/circuit-simulator/intro"
            className="mt-6 inline-block px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 font-medium"
          >
            Start Learning
          </Link>
        </div>
      </div>
    </div>
  );
}
