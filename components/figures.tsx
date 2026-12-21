export function FigTitle({
  children,
  hint,
}: {
  children: React.ReactNode;
  n: string;
  hint?: string;
}) {
  return (
    <>
      <h1 className="page-title">{children}</h1>
      {hint && <p>{hint}</p>}
    </>
  );
}
