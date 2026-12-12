import { Fragment } from 'react';
import { parseMarkdown, sanitizeUrl } from '../lib/markdown';

/**
 * Renders assistant answers as React elements built from the parser's node tree.
 *
 * There is no dangerouslySetInnerHTML anywhere in this path: model output is
 * only ever turned into text nodes and a fixed set of elements, so markup in an
 * answer cannot execute. Links whose target fails sanitizeUrl() render as plain
 * text rather than as an anchor.
 */

const EXTERNAL_REL = 'noopener noreferrer nofollow';

function renderText(value, keyPrefix) {
  const parts = String(value).split('\n');
  return parts.map((part, position) => (
    <Fragment key={`${keyPrefix}-t${position}`}>
      {position > 0 && <br />}
      {part}
    </Fragment>
  ));
}

function renderInline(nodes, keyPrefix) {
  if (!Array.isArray(nodes)) return null;

  return nodes.map((node, position) => {
    const key = `${keyPrefix}-${position}`;

    switch (node?.type) {
      case 'text':
        return <Fragment key={key}>{renderText(node.value, key)}</Fragment>;

      case 'strong':
        return <strong key={key}>{renderInline(node.children, key)}</strong>;

      case 'em':
        return <em key={key}>{renderInline(node.children, key)}</em>;

      case 'code':
        return <code key={key}>{node.value}</code>;

      case 'link': {
        const href = sanitizeUrl(node.href);
        const label = node.label || node.href || '';

        // A rejected target stays readable but is not clickable.
        if (!href) {
          return <Fragment key={key}>{label}</Fragment>;
        }

        const isExternal = href.startsWith('http://') || href.startsWith('https://');

        return (
          <a
            key={key}
            href={href}
            {...(isExternal ? { target: '_blank', rel: EXTERNAL_REL } : {})}
          >
            {label || href}
          </a>
        );
      }

      default:
        // Unknown node types degrade to readable text instead of disappearing.
        return <Fragment key={key}>{node?.value ?? ''}</Fragment>;
    }
  });
}

function renderBlocks(blocks) {
  if (!Array.isArray(blocks)) return null;

  return blocks.map((block, position) => {
    const key = `b${position}`;

    switch (block?.type) {
      case 'paragraph':
        return <p key={key}>{renderInline(block.children, key)}</p>;

      case 'heading': {
        const level = Math.min(Math.max(block.level || 3, 3), 6);
        const Tag = `h${level}`;
        return <Tag key={key}>{renderInline(block.children, key)}</Tag>;
      }

      case 'ordered':
        return (
          <ol key={key}>
            {(block.items || []).map((item, itemIndex) => (
              <li key={`${key}-i${itemIndex}`}>{renderInline(item, `${key}-i${itemIndex}`)}</li>
            ))}
          </ol>
        );

      case 'unordered':
        return (
          <ul key={key}>
            {(block.items || []).map((item, itemIndex) => (
              <li key={`${key}-i${itemIndex}`}>{renderInline(item, `${key}-i${itemIndex}`)}</li>
            ))}
          </ul>
        );

      case 'code':
        return (
          <pre key={key}>
            <code>{block.value}</code>
          </pre>
        );

      default:
        return null;
    }
  });
}

const AssistantMarkdown = ({ content }) => {
  const blocks = parseMarkdown(content);

  // Empty or unparseable content still renders the original text, never nothing.
  if (blocks.length === 0) {
    return <p>{typeof content === 'string' ? content : ''}</p>;
  }

  return <div className="rag-rich">{renderBlocks(blocks)}</div>;
};

export default AssistantMarkdown;