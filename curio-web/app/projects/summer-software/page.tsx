import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "../../components/ui/button";

/**
 * Project detail page for "Summer software" – a template project for
 * summer-time software lessons. Mirrors the circuit-simulator detail page.
 */
export default async function SummerSoftwareProjectPage() {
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

      <div className="bg-gradient-to-br from-amber-600 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-2xl">
            <span className="text-xs px-3 py-1 bg-white/20 rounded-full">
              Summer software
            </span>
            <h1 className="text-4xl font-semibold mt-4 mb-4">
              Summer software project
            </h1>
            <p className="text-lg text-amber-50 mb-6">
              A template summer software project. Start from a ready-made
              scaffold, edit it in the browser, and ship your own small web
              app. Your work is saved to your account so you can continue on
              any device.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/projects/summer-software/intro">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-orange-900 hover:bg-gray-100"
                >
                  Start Learning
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
            <li>Start Learning to follow the guided path (intro then lesson).</li>
            <li>Edit components and routes from the summer software template.</li>
            <li>Your work is saved to your account; continue on any device.</li>
          </ul>
          <Link
            href="/projects/summer-software/intro"
            className="mt-6 inline-block px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium"
          >
            Start Learning
          </Link>
        </div>
      </div>
    </div>
  );
}
