export function CornerDots({ edges = "bottom" }: { edges?: "bottom" | "both" }) {
  return (
    <>
      {edges === "both" ? (
        <>
          <span aria-hidden className="absolute top-0 left-0 z-20 size-[5px] bg-fg" />
          <span aria-hidden className="absolute top-0 right-0 z-20 size-[5px] bg-fg" />
        </>
      ) : null}
      <span aria-hidden className="absolute bottom-0 left-0 z-20 size-[5px] bg-fg" />
      <span aria-hidden className="absolute right-0 bottom-0 z-20 size-[5px] bg-fg" />
    </>
  );
}

export function MarginHatch() {
  return (
    <>
      <div
        aria-hidden
        className="hatch-fade-left pointer-events-none absolute right-full bottom-0 hidden h-16 w-[calc((100vw-950px)/2)] max-w-40 min-[1000px]:block"
      />
      <div
        aria-hidden
        className="hatch-fade-right pointer-events-none absolute bottom-0 left-full hidden h-16 w-[calc((100vw-950px)/2)] max-w-40 min-[1000px]:block"
      />
    </>
  );
}
