import { Button } from "@/components/ui/button";

export function WelcomeCard() {
  return (
    <section className="relative w-full max-w-xl rounded-xl border bg-card p-8 text-card-foreground shadow-xl shadow-primary/5 sm:p-12">
      <div className="mb-7 inline-flex size-12 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground shadow-lg shadow-primary/20">
        ✓
      </div>
      <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
        Setup complete
      </p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Shadcn UI is ready.
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
        Your first reusable component is connected to the theme and ready to
        customize for your application.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={() => window.alert("Your Shadcn button works!")}>
          Try the button
          <span aria-hidden="true">→</span>
        </Button>
        <Button variant="outline">View components</Button>
      </div>
    </section>
  );
}
