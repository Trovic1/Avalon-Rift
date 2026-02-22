import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <div className="glass rounded-3xl p-10 text-center">
        <h1 className="text-4xl font-bold">Avalon Rift</h1>
        <p className="mt-4 text-muted-foreground">Cashflow vault dashboard on Avalanche Fuji.</p>
        <Link href="/cashflow" className="mt-6 inline-block rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">
          Open Cashflow Dashboard
        </Link>
      </div>
    </main>
  );
}
