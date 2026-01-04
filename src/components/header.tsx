export function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex items-center justify-center">
          <nav className="hidden gap-8 md:flex">
            <a
              href="#"
              className="text-sm text-foreground hover:opacity-70 transition-opacity"
            >
              Browse
            </a>
            <a
              href="#"
              className="text-sm text-foreground hover:opacity-70 transition-opacity"
            >
              Docs
            </a>
            <a
              href="#"
              className="text-sm text-foreground hover:opacity-70 transition-opacity"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
