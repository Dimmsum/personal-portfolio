/* Line drawings for the process cards. Every stroke has pathLength=1 so CSS can draw it in. */
const P = (p: React.SVGProps<SVGPathElement>) => <path pathLength={1} {...p} />;

const art = {
  design: (
    <>
      <P d="M10 14h100v72H10z" />
      <P d="M10 28h100" />
      <P d="M22 42h40M22 52h28" />
      <P d="M74 40h26v26H74z" />
      <P d="M22 68h40v8H22z" className="hot" />
    </>
  ),
  develop: (
    <>
      <P d="M10 14h100v72H10z" />
      <P d="M36 38 22 50l14 12M84 38l14 12-14 12" />
      <P d="M68 32 52 68" className="hot" />
      <P d="M22 76h30M60 76h14" />
    </>
  ),
  deploy: (
    <>
      <P d="M60 86a36 36 0 1 1 0-72 36 36 0 0 1 0 72z" />
      <P d="M24 50h72M60 14c-22 20-22 52 0 72M60 14c22 20 22 52 0 72" />
      <P d="M60 66V34M48 46l12-12 12 12" className="hot" />
    </>
  ),
  handoff: (
    <>
      <P d="M30 14h46l16 16v56H30z" />
      <P d="M76 14v16h16" />
      <P d="M42 44h38M42 56h38" />
      <P d="m42 72 8 8 16-16" className="hot" />
    </>
  ),
};

export function ProcessArt({ name }: { name: keyof typeof art }) {
  return (
    <svg className="draw" viewBox="0 0 120 100" aria-hidden="true">
      {art[name]}
    </svg>
  );
}
