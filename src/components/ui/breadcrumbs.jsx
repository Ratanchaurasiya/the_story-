import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], dark = false }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-1.5 text-[15px] font-sans">
      <Link
        to="/"
        className={`inline-flex items-center gap-1.5 transition-colors ${
          dark ? 'text-muted hover:text-accent-soft' : 'text-muted hover:text-accent'
        }`}
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            <ChevronRight className={`w-3.5 h-3.5 ${dark ? 'text-cream/30' : 'text-accent/60'}`} />
            {isLast || !item.to ? (
              <span
                aria-current="page"
                className={`font-semibold ${dark ? 'text-accent-soft' : 'text-fg'}`}
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className={`transition-colors ${
                  dark ? 'text-muted hover:text-accent-soft' : 'text-muted hover:text-accent'
                }`}
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
