import './tamawal-ceer.css';
import TamawalCeerInfoFloat from './_components/TamawalCeerInfoFloat';

// Floating "Rsv. Payment" info panel — set to false to hide it
const SHOW_INFO_FLOAT = true;

export default function TamawalCeerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tamawal-ceer">
      <div className="tamawal-ceer-screen">{children}</div>
      {SHOW_INFO_FLOAT && <TamawalCeerInfoFloat />}
    </div>
  );
}
