import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import {MessageCircleQuestion, Send, X} from 'lucide-react';
import styles from './styles.module.css';

// «Pregúntale al manual»: manda la duda a la API de NubeTec, que busca las páginas que
// tienen que ver y contesta con ellas. Sin `DOCS_CHAT_URL` al compilar, no aparece.

type Source = {title: string; url: string};
type Turn = {question: string; answer?: string; sources?: Source[]; whatsapp?: string; error?: string};

const sectionOf = (path: string) => (path.startsWith('/loble') ? 'loble' : path.startsWith('/pagos') ? 'pagos' : 'facturador');

// Solo enlaces [texto](https://…) y saltos de línea: lo demás se muestra como texto.
function renderAnswer(text: string): ReactNode[] {
  return text.split('\n').map((line, i) => {
    const parts: ReactNode[] = [];
    const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\*\*([^*]+)\*\*/g;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(line))) {
      parts.push(line.slice(last, m.index));
      if (m[2]) parts.push(<a key={m.index} href={m[2]}>{m[1]}</a>);
      else parts.push(<strong key={m.index}>{m[3]}</strong>);
      last = m.index + m[0].length;
    }
    parts.push(line.slice(last));
    return <p key={i}>{parts}</p>;
  });
}

export default function AskManual(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const url = String(siteConfig.customFields?.docsChatUrl ?? '');
  const {pathname} = useLocation();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { end.current?.scrollIntoView({block: 'end'}); }, [turns, busy]);
  if (!url) return null;

  async function ask() {
    const q = question.trim();
    if (q.length < 3 || busy) return;
    setQuestion('');
    setBusy(true);
    setTurns((t) => [...t, {question: q}]);
    let turn: Turn;
    try {
      const res = await fetch(`${url.replace(/\/$/, '')}/public/docs-chat/ask`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({question: q, section: sectionOf(pathname), page: pathname}),
      });
      const data = await res.json().catch(() => ({}));
      turn = res.ok
        ? {question: q, answer: data.answer, sources: data.sources, whatsapp: data.found ? undefined : data.whatsapp}
        : {question: q, error: data.message || 'No pudimos contestar ahora. Intenta en un momento.', whatsapp: data.whatsapp};
    } catch {
      turn = {question: q, error: 'No hay conexión con el asistente. Revisa tu internet e intenta otra vez.'};
    }
    setTurns((t) => [...t.slice(0, -1), turn]);
    setBusy(false);
  }

  return (
    <>
      {!open && (
        <button type="button" className={styles.fab} onClick={() => setOpen(true)} aria-label="Pregúntale al manual">
          <MessageCircleQuestion size={20} aria-hidden />
          <span>Pregúntale al manual</span>
        </button>
      )}
      {open && (
        <section className={styles.panel} role="dialog" aria-label="Pregúntale al manual">
          <header className={styles.head}>
            <strong>Pregúntale al manual</strong>
            <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Cerrar">
              <X size={18} aria-hidden />
            </button>
          </header>
          <div className={styles.body}>
            {turns.length === 0 && (
              <p className={styles.hint}>
                Escribe tu duda como se la dirías a soporte. Por ejemplo: «¿Cómo abro la caja en Loble?» o «¿Cómo pago mi plan con Yape?».
              </p>
            )}
            {turns.map((t, i) => (
              <div key={i} className={styles.turn}>
                <div className={styles.q}>{t.question}</div>
                {t.answer && <div className={styles.a}>{renderAnswer(t.answer)}</div>}
                {t.error && <div className={styles.err}>{t.error}</div>}
                {t.whatsapp && (
                  <a className={styles.wa} href={`https://wa.me/${t.whatsapp}`} target="_blank" rel="noreferrer">Escribir a soporte por WhatsApp</a>
                )}
              </div>
            ))}
            {busy && <div className={styles.wait}>Buscando en el manual…</div>}
            <div ref={end} />
          </div>
          <form className={styles.form} onSubmit={(e) => { e.preventDefault(); ask(); }}>
            <textarea
              ref={input}
              rows={2}
              maxLength={500}
              value={question}
              placeholder="Escribe tu pregunta"
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(); } }}
            />
            <button type="submit" disabled={busy || question.trim().length < 3} aria-label="Enviar">
              <Send size={18} aria-hidden />
            </button>
          </form>
          <p className={styles.foot}>Contesta con lo que dice este manual. Revisa los pasos en la página enlazada.</p>
        </section>
      )}
    </>
  );
}
