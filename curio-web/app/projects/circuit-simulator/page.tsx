import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";

/**
 * Project page for "Circuit simulator" – uses our simulator (curio-circuit-sim), not Wokwi.
 * Sends users to the simulator list to create or open a project; the actual embed is at
 * /projects/simulator/[projectId].
 */
export default async function CircuitSimulatorProjectPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/dashboard"
            className="text-sky-600 hover:text-sky-700 font-medium"
          >
            ← Back to Dashboard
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
            <p className="text-lg text-indigo-100 mb-8">
              Create and edit Arduino circuits in the browser. Your diagrams and
              code are saved to your account. Use the Curio circuit simulator
              (no Wokwi) so you can pick up where you left off on any device.
            </p>
            <Link
              href="/projects/simulator"
              className="inline-flex items-center px-6 py-3 bg-white text-indigo-900 font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Open simulator projects
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            How it works
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Create a new project or open an existing one.</li>
            <li>Edit the circuit diagram and Arduino code in the simulator.</li>
            <li>Save to store your work; it’s tied to your account.</li>
            <li>Log in on another device to continue the same project.</li>
          </ul>
          <Link
            href="/projects/simulator"
            className="mt-6 inline-block px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 font-medium"
          >
            Go to simulator projects
          </Link>
        </div>
      </div>
    </div>
  );
}
