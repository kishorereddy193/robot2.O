import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  title?: string;
  language?: string;
}

const TOKEN_KEYWORDS = new Set([
  'const', 'int', 'long', 'float', 'double', 'bool', 'char', 'void',
  'unsigned', 'if', 'else', 'for', 'while', 'return', 'true', 'false',
  'String', 'import', 'as', 'def', 'setup', 'loop', 'HIGH', 'LOW',
  'OUTPUT', 'INPUT', 'INPUT_PULLUP', 'LED_BUILTIN',
]);

function highlightLine(line: string, lineIndex: number): React.ReactNode {
  const commentIdx = line.indexOf('//');
  const hashComment = line.trimStart().startsWith('# ');

  if (hashComment) {
    return (
      <span key={lineIndex} className="text-slate-400 italic">
        {line}
      </span>
    );
  }

  let codePart = line;
  let commentPart = '';
  if (commentIdx >= 0) {
    codePart = line.slice(0, commentIdx);
    commentPart = line.slice(commentIdx);
  }

  if (codePart.trimStart().startsWith('#include')) {
    return (
      <span key={lineIndex}>
        <span className="text-pink-400">{codePart}</span>
        {commentPart && <span className="text-slate-400 italic">{commentPart}</span>}
      </span>
    );
  }

  const tokens = codePart.split(/("[^"]*"|'[^']*'|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b)/g);

  return (
    <span key={lineIndex}>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok.startsWith('"') || tok.startsWith("'")) {
          return (
            <span key={i} className="text-amber-300">
              {tok}
            </span>
          );
        }
        if (TOKEN_KEYWORDS.has(tok)) {
          return (
            <span
              key={i}
              className={
                ['HIGH', 'LOW', 'OUTPUT', 'INPUT', 'INPUT_PULLUP', 'LED_BUILTIN', 'true', 'false'].includes(tok)
                  ? 'text-orange-300'
                  : 'text-violet-300 font-medium'
              }
            >
              {tok}
            </span>
          );
        }
        if (/^\d+(?:\.\d+)?$/.test(tok)) {
          return (
            <span key={i} className="text-sky-300">
              {tok}
            </span>
          );
        }
        if (['pinMode', 'digitalWrite', 'digitalRead', 'analogWrite', 'analogRead', 'pulseIn', 'delay', 'delayMicroseconds', 'millis', 'map', 'constrain', 'abs', 'Serial', 'Servo', 'SoftwareSerial', 'WiFi', 'WebServer', 'Stepper', 'DHT'].includes(tok)) {
          return (
            <span key={i} className="text-cyan-300">
              {tok}
            </span>
          );
        }
        return <span key={i}>{tok}</span>;
      })}
      {commentPart && <span className="text-slate-400 italic">{commentPart}</span>}
    </span>
  );
}

export function CodeBlock({ code, title = 'sketch.ino', language = 'Arduino C++' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const lines = code.trimEnd().split('\n');

  return (
    <div className="rounded-2xl overflow-hidden bg-[#170F2E] border border-violet-900/60 shadow-lg">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#20163E] border-b border-violet-800/40">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-mono text-violet-200 truncate">{title}</span>
          <span className="text-xs text-violet-400/80 hidden sm:inline">· {language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600/30 hover:bg-violet-600/55 text-violet-100 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy Code'}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="text-[13px] leading-relaxed font-mono text-slate-100 m-0">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span className="select-none w-8 pr-4 text-right text-violet-400/45 tabular-nums shrink-0">
                  {i + 1}
                </span>
                <span className="whitespace-pre">{highlightLine(line, i)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
