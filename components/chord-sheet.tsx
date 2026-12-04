import { parseChordPro, transformChordPro } from "@/lib/chordpro";

export function ChordSheet({
  chordpro,
  steps = 0,
  flats = false,
  showChords = true,
  className,
}: {
  chordpro: string;
  steps?: number;
  flats?: boolean;
  showChords?: boolean;
  className?: string;
}) {
  const source = transformChordPro(chordpro, steps, flats, showChords);
  const { blocks } = parseChordPro(source);

  return (
    <div className={`chord-sheet text-[15px] leading-relaxed ${className ?? ""}`}>
      {blocks.map((block, index) => {
        if (block.type === "blank") {
          return <div key={index} className="h-3" />;
        }

        if (block.type === "section") {
          return (
            <div key={index} className="sheet-section">
              <span>{block.label}</span>
            </div>
          );
        }

        return (
          <div key={index} className="chord-line">
            {block.segments.map((segment, segmentIndex) => (
              <span key={segmentIndex} className="chord-token">
                {showChords ? (
                  <span className="chord-name">{segment.chord ?? "\u00A0"}</span>
                ) : null}
                <span className="chord-text">{segment.text || "\u00A0"}</span>
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
