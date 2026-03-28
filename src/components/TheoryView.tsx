"use client";

import { BookOpen } from "lucide-react";

interface Props {
  title: string;
  content: string;
}

function parseContent(text: string): React.ReactNode[] {
  const paragraphs = text.split("\\n").filter(Boolean);
  return paragraphs.map((p, i) => {
    // Parse bold and italic
    const parts: React.ReactNode[] = [];
    let remaining = p;
    let key = 0;

    while (remaining.length > 0) {
      // Bold
      const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
      // Italic
      const italicMatch = remaining.match(/\*(.+?)\*/);

      const firstMatch =
        boldMatch && italicMatch
          ? boldMatch.index! <= italicMatch.index!
            ? boldMatch
            : italicMatch
          : boldMatch || italicMatch;

      if (!firstMatch) {
        parts.push(remaining);
        break;
      }

      const idx = firstMatch.index!;
      if (idx > 0) {
        parts.push(remaining.slice(0, idx));
      }

      if (firstMatch[0].startsWith("**")) {
        parts.push(
          <strong key={key++} className="text-text font-semibold">
            {firstMatch[1]}
          </strong>
        );
      } else {
        parts.push(
          <em key={key++} className="text-primary-light">
            {firstMatch[1]}
          </em>
        );
      }

      remaining = remaining.slice(idx + firstMatch[0].length);
    }

    return (
      <p key={i} className="text-text-muted leading-relaxed">
        {parts}
      </p>
    );
  });
}

export default function TheoryView({ title, content }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-accent">
        <BookOpen size={20} />
        <span className="text-sm font-medium uppercase tracking-wider">
          Теория
        </span>
      </div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <div className="space-y-3 p-6 bg-surface-light rounded-2xl border border-surface-lighter">
        {parseContent(content)}
      </div>
    </div>
  );
}
