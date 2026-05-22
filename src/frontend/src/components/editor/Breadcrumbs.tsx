interface BreadcrumbsProps {
  filePath: string;
}

export default function Breadcrumbs({ filePath }: BreadcrumbsProps) {
  if (!filePath) return null;

  const parts = filePath.replace(/^\//, "").split("/");

  return (
    <div
      data-ocid="editor.breadcrumbs"
      className="flex items-center gap-1 px-3 py-1 text-xs bg-[#0d0d14]/60 border-b border-white/5 overflow-hidden"
    >
      {parts.map((part, i) => {
        const isLast = i === parts.length - 1;
        return (
          <span
            key={part + String(i)}
            className="flex items-center gap-1 min-w-0"
          >
            {i > 0 && (
              <span className="text-slate-600 flex-shrink-0">&#8250;</span>
            )}
            <span
              className={
                isLast
                  ? "truncate text-slate-100 font-medium"
                  : "truncate text-slate-500 hover:text-slate-300 cursor-pointer transition-colors"
              }
            >
              {part}
            </span>
          </span>
        );
      })}
    </div>
  );
}
