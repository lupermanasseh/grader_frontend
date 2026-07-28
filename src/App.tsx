import { Login } from "@/components/login";

function App() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-10 text-foreground sm:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--color-primary)/0.13,transparent_32%),radial-gradient(circle_at_bottom_right,var(--color-primary)/0.09,transparent_32%)]" />
      <div className="absolute top-12 left-[8%] size-2 rounded-full bg-primary/25" />
      <div className="absolute right-[7%] bottom-16 size-3 rounded-full bg-primary/20" />
      <Login />
    </main>
  );
}

export default App;
