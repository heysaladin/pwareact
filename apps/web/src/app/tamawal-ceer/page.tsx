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
  {
    name: 'Flow — Down Payment',
    screens: [
      ['01 · Order detail', '/tamawal-ceer/down-payment/01-order-detail'],
      ['02 · Select your VIN', '/tamawal-ceer/down-payment/02-select-vin'],
      ['03 · Review order — pay down payment', '/tamawal-ceer/down-payment/03-review-order'],
      ['03 · Explore estimate (before down payment)', '/tamawal-ceer/down-payment/03-explore-estimate'],
      ['03 · Indicative offers (before down payment)', '/tamawal-ceer/down-payment/03-indicative-offers'],
      ['03 · Offer details (before down payment)', '/tamawal-ceer/down-payment/03-offer-details'],
      ['03 · Compare offers (before down payment)', '/tamawal-ceer/down-payment/03-compare-offers'],
      ['04 · Thank you — down payment received', '/tamawal-ceer/down-payment/04-thank-you'],
      ['05 · Explore estimate (after down payment)', '/tamawal-ceer/down-payment/05-explore-estimate'],
      ['05 · Indicative offers (after down payment)', '/tamawal-ceer/down-payment/05-indicative-offers'],
      ['05 · Offer details (after down payment)', '/tamawal-ceer/down-payment/05-offer-details'],
      ['05 · Compare offers (after down payment)', '/tamawal-ceer/down-payment/05-compare-offers'],
      ['06 · Register interest', '/tamawal-ceer/down-payment/06-register-interest'],
      ['06 · Interest registered', '/tamawal-ceer/down-payment/06-success'],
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
