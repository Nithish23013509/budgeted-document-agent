import { useRef, useState } from 'react';
import { FileText, Upload, LoaderCircle, CircleCheck, Trash2 } from 'lucide-react';
import { uploadPdf } from '../api';

export default function UploadPanel({ doc, onChange }) {
  const picker = useRef(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  async function upload(files) {
    if (!files.length || loading) return;
    const file = files[0];
    if (files.length !== 1 || !/\.pdf$/i.test(file.name)) {
      setError('Choose one PDF file at a time.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      onChange(await uploadPdf(file));
    } catch (err) {
      setError(err instanceof TypeError ? 'Cannot reach the upload server. Please try again.' : err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="document">
      <h2><FileText />Document</h2>
      {doc ? (
        <div className="file">
          <span><CircleCheck size={16} />Ready to chat</span>
          <strong>{doc.title}</strong>
          {doc.pages} {doc.pages === 1 ? 'page' : 'pages'}
          <button onClick={() => {
            if (window.confirm('Remove this PDF from the workspace and clear the chat? The server keeps the uploaded file.')) onChange(null);
          }}><Trash2 size={16} />Remove document</button>
        </div>
      ) : (
        <>
          <input hidden ref={picker} type="file" accept=".pdf,application/pdf"
            onChange={e => { upload(e.target.files); e.target.value = ''; }} />
          <button className={dragging ? 'drop active' : 'drop'} disabled={loading}
            onClick={() => picker.current.click()}
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); upload(e.dataTransfer.files); }}>
            <img src="/folder.svg" alt="" width="106" />
            <strong>{loading ? 'Reading your PDF…' : 'Drop your PDF here'}</strong>
            <span className="primary">{loading ? <LoaderCircle className="spin" /> : <Upload size={17} />}
              {loading ? 'Uploading…' : 'Browse files'}
            </span>
          </button>
          {error && <p role="alert">{error}</p>}
        </>
      )}
    </section>
  );
}