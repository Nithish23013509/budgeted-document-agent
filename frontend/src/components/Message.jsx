import TracePanel from './TracePanel';

export default function Message({ question, error, result }) {
  if (question) return <div className="question">{question}</div>;
  if (error) return <p role="alert">{error}</p>;
  const { answer, status, supporting_pages: pages, calls_used, calls_remaining, trace } = result;
  return (
    <article>
      <strong>DocuLens</strong>
      {status === 'INSUFFICIENT_INFORMATION' && <p className="warning">Insufficient information</p>}
      <div className="answer">{answer}</div>
      <div className="sources">
        {pages?.map(page => <span key={page}>Page {page}</span>)}
        {calls_used != null && <span>{calls_used} / {calls_used + calls_remaining} tool calls</span>}
      </div>
      <TracePanel trace={trace} />
    </article>
  );
}