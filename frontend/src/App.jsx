import { useRef, useState } from 'react';
import { CircleHelp, Moon, Sun, X, ArrowUpRight, List, TextAlignStart, Search } from 'lucide-react';
import UploadPanel from './components/UploadPanel';
import ChatPanel from './components/ChatPanel';
import '@fontsource-variable/inter/index.css';
import './styles.css';

const suggestions = [
  [TextAlignStart, 'Summarize this document'],
  [List, 'What are the key takeaways?'],
  [Search, 'Find important dates and figures'],
];

export default function App() {
  const [doc, setDoc] = useState(null);
  const [draft, setDraft] = useState('');
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const help = useRef(null);
  const editor = useRef(null);

  function suggest(text) {
    setDraft(text);
    editor.current.focus();
  }

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header>
        <div className="bar">
          <h1><img src="/favicon.svg" width="37" alt="" />DocuLens</h1>
          <button className="help" onClick={() => help.current.showModal()}>
            <CircleHelp size={18} />How it works
          </button>
          <button className="theme" aria-label={dark ? 'Use light mode' : 'Use dark mode'}
            onClick={() => {
              localStorage.setItem('theme', dark ? 'light' : 'dark');
              setDark(!dark);
            }}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <main>
        <aside>
          <UploadPanel doc={doc} onChange={next => {
            if (!next) setDraft('');
            setDoc(next);
          }} />
          <section className="suggestions">
            <h3>Suggested questions</h3>
            {suggestions.map(([Icon, label]) =>
              <button key={label} onClick={() => suggest(label)}>
                <Icon size={17} />{label}<ArrowUpRight size={16} />
              </button>
            )}
          </section>
        </aside>
        <ChatPanel key={doc?.doc_id} doc={doc} input={draft} setInput={setDraft} editor={editor} />
      </main>
      <dialog ref={help} aria-labelledby="guide">
        <button className="close" aria-label="Close help" onClick={() => help.current.close()}><X /></button>
        <h2 id="guide">How it works</h2>
        <ol>
          <li>Upload one PDF. The server saves the file and reads its pages.</li>
          <li>Type a question or edit a suggestion, then press Enter. Use Shift + Enter for a new line.</li>
          <li>The agent can use up to six document tools per question. Review the cited pages and expand the agent trace to see what it checked.</li>
          <li>Removing the document clears this chat. The uploaded file stays on the server.</li>
        </ol>
      </dialog>
    </div>
  );
}
