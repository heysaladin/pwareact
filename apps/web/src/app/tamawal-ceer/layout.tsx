import './tamawal-ceer.css';
import TamawalCeerInfoFloat from './_components/TamawalCeerInfoFloat';

export default function TamawalCeerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tamawal-ceer">
      <div className="tamawal-ceer-screen">{children}</div>
      <TamawalCeerInfoFloat />
    </div>
  );
}
