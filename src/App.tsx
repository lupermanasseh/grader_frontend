import { WelcomeCard } from "@/components/welcome-card";

function App() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--color-primary)/0.12,transparent_34%),radial-gradient(circle_at_bottom_right,var(--color-primary)/0.08,transparent_30%)]" />
      <WelcomeCard />
    </main>
  );
}

export default App;
