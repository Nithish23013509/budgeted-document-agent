import { useEffect, useRef, useState } from 'react';
import { ArrowUp, MessageSquare, Zap, LoaderCircle } from 'lucide-react';
import { askQuestion, createSession } from '../api';
import Message from './Message';

export default function ChatPanel({ doc, input, setInput, editor }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const session = useRef(null);
  const history = useRef(null);
  const ready = doc && input.trim() && !loading;

  useEffect(() => {
    history.current.scrollTop = history.current.scrollHeight;
  }, [messages, loading]);

  async function send() {
    if (!ready) return;
    const question = input.trim();
    setMessages(prev => [...prev, { question }]);
    setInput('');
    setLoading(true);
    editor.current.focus();
    try {
      if (!session.current) session.current = (await createSession()).session_id;
      const result = await askQuestion(doc.doc_id, question, session.current);
      setMessages(prev => [...prev, { result }]);
    } catch (err) {
      setMessages(prev => [...prev, { error: err.message }]);
      setInput(value => value || question);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="chat">
      <div className="chat-head">
        <h2><MessageSquare />Chat</h2>
        <span className="budget"><Zap size={15} />6 tool calls per question</span>
      </div>
      <div className="history" ref={history} role="log" aria-label="Conversation">
        {!messages.length && (
          <div className="welcome">
            <img src="/chat.svg" alt="" width="260" />
            <h3>{doc ? 'Your PDF is ready' : 'Chat with your PDF'}</h3>
            <p>{doc ? 'Ask a question or choose a suggestion to get started.' :
              'Upload a PDF to ask questions and get answers with page references.'}</p>
          </div>
        )}
        {messages.map((message, i) => <Message key={i} {...message} />)}
        {loading && <div className="loading"><LoaderCircle className="spin" />Reading your document…</div>}
      </div>
      <div className="composer">
        <textarea ref={editor} value={input} rows={1} aria-label="Question about your document"
          placeholder="Ask a question about your document…"
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }} />
        <button disabled={!ready} aria-label="Send question" onClick={send}><ArrowUp /></button>
      </div>
      <small>{!doc && input.trim() ? 'Upload a PDF to send this question.' : 'Enter to send  ·  Shift + Enter for a new line'}</small>
    </section>
  );
}
