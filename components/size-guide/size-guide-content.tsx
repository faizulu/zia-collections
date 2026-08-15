import { sizeGuideCopy } from "@/lib/data/size-guide";

export function SizeGuideContent({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-8">
      <p className="text-sm leading-7 text-muted">{sizeGuideCopy.intro}</p>
      <p className="border border-dashed border-accent-soft bg-surface px-4 py-3 text-xs uppercase tracking-[0.14em] text-accent">
        {sizeGuideCopy.disclaimer}
      </p>
      <div className={compact ? "space-y-4" : "grid gap-6 md:grid-cols-2"}>
        {sizeGuideCopy.howTo.map((item) => (
          <div key={item.title}>
            <h3 className="font-serif text-xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
          </div>
        ))}
      </div>
      <Chart {...sizeGuideCopy.women} />
      <Chart {...sizeGuideCopy.girls} />
    </div>
  );
}

function Chart({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto">
      <p className="eyebrow mb-3">{caption}</p>
      <table className="w-full min-w-[420px] text-left text-sm">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} className="border-b border-border py-2 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell + row[0]} className="border-b border-border py-2 text-muted">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
