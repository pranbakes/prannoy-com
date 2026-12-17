import { Fragment } from "react";
import {
  splitStanzaIntoLines,
  type PoemInlineNode,
  type PoemStanza,
} from "@/lib/poem-body";

/**
 * One stanza, with the poet's own line breaks. A line too long for the
 * screen wraps to a hanging indent, so a wrap never looks like a break.
 */
export default function Stanza({
  stanza,
  className = "",
}: {
  stanza: PoemStanza;
  className?: string;
}) {
  return (
    <div className={className}>
      {splitStanzaIntoLines(stanza.children).map((line, i) => (
        <div key={i} className="pl-[1.4em] indent-[-1.4em] whitespace-pre-wrap">
          {renderInline(line)}
        </div>
      ))}
    </div>
  );
}

function renderInline(nodes: PoemInlineNode[]) {
  return nodes.map((node, i) => {
    const text = node.text ?? "";
    if (node.bold && node.italic) {
      return (
        <strong key={i}>
          <em>{text}</em>
        </strong>
      );
    }
    if (node.bold) return <strong key={i}>{text}</strong>;
    if (node.italic) return <em key={i}>{text}</em>;
    return <Fragment key={i}>{text}</Fragment>;
  });
}
