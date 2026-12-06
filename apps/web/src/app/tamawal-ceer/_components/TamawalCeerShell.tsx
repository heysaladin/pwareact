import Link from 'next/link';

interface TamawalCeerShellProps {
  children: React.ReactNode;
  closeIconSrc: string;
  backHref?: string;
  onClose?: () => void;
  stretch?: boolean;
  minHeight?: boolean;
}

export default function TamawalCeerShell({
  children,
  closeIconSrc,
  backHref,
  onClose,
  stretch = false,
  minHeight = false,
}: TamawalCeerShellProps) {
  const overlayStyle: React.CSSProperties = stretch
    ? {alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",boxSizing:"border-box"}
    : {flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",boxSizing:"border-box"};

  const flowStyle: React.CSSProperties = {
    width:1080,
    ...(stretch ? {alignSelf:"stretch"} : {}),
    flexShrink:0,
    position:"relative",
    backgroundColor:"#07141A",
    border:"1px solid rgba(189,189,189,0.2)",
    boxSizing:"border-box",
    display:"flex",
    flexDirection:"column",
    alignItems:"flex-start",
    ...(minHeight ? {minHeight:"100vh"} : {}),
  };

  return (
    <div data-n="OVERLAY" style={overlayStyle}>
      {(onClose || backHref) && (
        // Full-height rail so the close button can stick to the top while the drawer scrolls
        <div style={{position:"absolute",top:0,bottom:0,right:"100%",width:65,zIndex:201,pointerEvents:"none"}}>
          {onClose ? (
            <img alt="" data-n="Header" src={closeIconSrc} onClick={onClose} style={{width:65,height:65,position:"sticky",top:0,display:"block",maxWidth:"none",cursor:"pointer",pointerEvents:"auto"}} />
          ) : (
            <Link href={backHref!} style={{display:"contents"}}><img alt="" data-n="Header" src={closeIconSrc} style={{width:65,height:65,position:"sticky",top:0,display:"block",maxWidth:"none",pointerEvents:"auto"}} /></Link>
          )}
        </div>
      )}
      <div data-n="Tamawal flow" style={flowStyle}>
        {children}
      </div>
    </div>
  );
}
