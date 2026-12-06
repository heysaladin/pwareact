'use client';

import { createContext, useContext } from 'react';
import Link from 'next/link';

/** Returns true when the href was handled in place (e.g. switched an overlay step) */
type FlowNav = (href: string) => boolean;

const FlowNavContext = createContext<FlowNav | null>(null);

export function FlowNavProvider({ nav, children }: { nav: FlowNav; children: React.ReactNode }) {
  return <FlowNavContext.Provider value={nav}>{children}</FlowNavContext.Provider>;
}

/**
 * Regular next/link outside a flow. Inside a FlowNavProvider, hrefs the flow knows
 * about switch steps instead of navigating. Respects onClick handlers that call
 * preventDefault (e.g. form validation).
 */
export default function FlowLink({ href, onClick, ...rest }: React.ComponentProps<typeof Link>) {
  const nav = useContext(FlowNavContext);
  return (
    <Link
      href={href}
      {...rest}
      onClick={e => {
        onClick?.(e);
        if (e.defaultPrevented || !nav) return;
        if (nav(typeof href === 'string' ? href : href.pathname ?? '')) e.preventDefault();
      }}
    />
  );
}
