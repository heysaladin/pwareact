import Link from 'next/link';

export const metadata = { title: 'Tamawal × CEER' };

const flows = [
  {
    name: 'Flow — Register Interest',
    screens: [
      ['01 · Vehicle Configuration', '/tamawal-ceer/register-interest/01-vehicle-configuration'],
      ['02 · Checkout', '/tamawal-ceer/register-interest/02-checkout'],
      ['02 · Checkout — Payment', '/tamawal-ceer/register-interest/02-checkout-payment'],
      ['02 · Reservation paid', '/tamawal-ceer/register-interest/02-reservation-paid'],
      ['03 · Preliminary Search', '/tamawal-ceer/register-interest/03-preliminary-search'],
      ['04 · Indicative Offers', '/tamawal-ceer/register-interest/04-indicative-offers'],
      ['04 · Offer Details', '/tamawal-ceer/register-interest/04-offer-details'],
      ['04 · Compare Offers', '/tamawal-ceer/register-interest/04-compare-offers'],
      ['05 · Register Interest', '/tamawal-ceer/register-interest/05-register-interest'],
      ['05 · Interest Registered', '/tamawal-ceer/register-interest/05-success'],
      ['03 · Preliminary Search (no reservation)', '/tamawal-ceer/register-interest/03-preliminary-search-unpaid'],
      ['04 · Indicative Offers (no reservation)', '/tamawal-ceer/register-interest/04-indicative-offers-unpaid'],
      ['04 · Offer Details (no reservation)', '/tamawal-ceer/register-interest/04-offer-details-unpaid'],
      ['04 · Compare Offers (no reservation)', '/tamawal-ceer/register-interest/04-compare-offers-unpaid'],
    ],
  },
];

export default function TamawalCeerIndex() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#07141A', color: '#DADADA', padding: 64, fontFamily: 'var(--font-ceer-text)' }}>
      <h1 style={{ fontFamily: 'var(--font-ceer-headline)', fontSize: 32, textTransform: 'uppercase', margin: '0 0 40px' }}>Tamawal × CEER</h1>
      {flows.map((flow) => (
        <section key={flow.name} style={{ marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'var(--font-ceer-headline)', fontSize: 16, textTransform: 'uppercase', margin: '0 0 16px' }}>{flow.name}</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {flow.screens.map(([label, href]) => (
              <li key={href}>
                <Link href={href} style={{ color: '#DADADA', fontSize: 14 }}>{label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
