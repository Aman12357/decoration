import React from 'react';
import { ChevronRight } from 'lucide-react';
import { buildHref } from '../lib/router.js';

export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <ChevronRight size={13} className="breadcrumb-sep" aria-hidden="true" />
            )}
            {isLast || !item.to ? (
              <span className={isLast ? 'breadcrumb-current' : ''}>{item.label}</span>
            ) : (
              <a href={buildHref(item.to, item.params)} className="breadcrumb-link">
                {item.label}
              </a>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
