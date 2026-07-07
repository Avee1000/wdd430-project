import Link from 'next/link';

export default function Header() {
  return (
    <header className="h-auto bg-brand-background text-gray-100 flex justify-between items-center w-full">
      <div id="navigationContainer" className="relative z-20 w-full">
        <div className="mx-auto flex w-full items-center justify-between">
          <div className="flex items-center justify-center p-4 px-8 bg-header">
            <Link
              href="/"
              id="header-title"
              className="rounded-md text-2xl font-bold tracking-tight transition-all hover:scale-90 hover:text-gray-900 hover:transition-all hover:duration-1000 hover:ease-out"
            >
              Pantry
            </Link>
          </div>

          <nav aria-label="Primary">
            <ul className="flex items-center gap-1 sm:gap-2 px-4">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About' }
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-md px-3 py-2 text-l font-medium text-brand-text transition hover:bg-brand-secondary hover:text-black"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}