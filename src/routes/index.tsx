import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-semibold">olá</h1>
    </main>
  );
}
