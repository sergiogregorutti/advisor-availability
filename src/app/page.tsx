import { AdvisorList } from "@/components/AdvisorList";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Available Advisors
        </h1>
        <AdvisorList />
      </main>
    </div>
  );
}
