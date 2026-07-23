export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] bg-[color:var(--color-bg-alt)]/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-[color:var(--color-text-secondary)] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>© 2026 Mourad Thabit. Tous droits réservés.</p>
        <p>Built with Next.js, TypeScript, Tailwind CSS, and Vercel.</p>
      </div>
    </footer>
  );
}
