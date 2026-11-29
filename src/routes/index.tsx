import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Uppingham Hopper — Coming soon" },
      { name: "description", content: "Uppingham Hopper is coming soon." },
      { property: "og:title", content: "Uppingham Hopper" },
      { property: "og:description", content: "Uppingham Hopper is coming soon." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Coming soon</p>
      <h1 className="mt-4 font-serif text-5xl font-bold text-foreground sm:text-7xl">
        Uppingham Hopper
      </h1>
      <div className="mt-6 h-1 w-24 rounded-full bg-primary" />
      <p className="mt-6 max-w-md text-lg text-muted-foreground">
        Something new is on its way. Check back soon.
      </p>
    </main>
  );
}
