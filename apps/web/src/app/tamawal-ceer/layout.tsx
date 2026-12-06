import './tamawal-ceer.css';

export default function TamawalCeerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tamawal-ceer">
      <div className="tamawal-ceer-screen">{children}</div>
    </div>
  );
}
