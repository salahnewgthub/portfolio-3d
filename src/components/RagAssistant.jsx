import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';
import useReducedMotion from '../hooks/useReducedMotion';
import AssistantMarkdown from './AssistantMarkdown';
import './RagAssistant.css';

const starterMessage = {
  role: 'assistant',
  content: 'Hi! I can answer questions about Salahuddin’s work, skills, projects, and contact details.',
  sources: [],
};

const suggestedQuestions = [
  'What services does Salahuddin offer?',
  'Which projects are prototypes?',
  'What is the portfolio RAG assistant built with?',
];

const RagAssistant = () => {
  const [messages, setMessages] = useState([starterMessage]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const messagesContainerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    messagesContainerRef.current?.scrollTo({
      top: messagesContainerRef.current.scrollHeight,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }, [messages, pending, reducedMotion]);

  const askQuestion = async (rawQuestion) => {
    const question = rawQuestion.trim();
    if (!question || pending) {
      return;
    }

    setError('');
    setPending(true);
    setDraft('');
    setMessages((current) => [...current, { role: 'user', content: question }]);
    const history = messages.slice(-6).map(({ role, content }) => ({ role, content }));

    try {
      let response;
      try {
        response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, history }),
        });
      } catch (requestError) {
        console.error('Could not reach the portfolio assistant API:', requestError);
        setError('Could not reach the assistant. Check your connection and try again.');
        setDraft(question);
        return;
      }

      let result;
      try {
        result = await response.json();
      } catch (responseError) {
        console.error('The portfolio assistant returned an invalid response:', responseError);
        setError('The assistant returned an unreadable response. Please try again.');
        setDraft(question);
        return;
      }

      if (!response.ok) {
        setError(
          result && typeof result.error === 'string'
            ? result.error
            : 'The assistant could not answer right now.',
        );
        setDraft(question);
        return;
      }
      if (
        !result
        || typeof result.answer !== 'string'
        || !Array.isArray(result.sources)
        || result.sources.some((source) => typeof source !== 'string')
      ) {
        setError('The assistant returned an invalid answer. Please try again.');
        setDraft(question);
        return;
      }

      setMessages((current) => [
        ...current,
        { role: 'assistant', content: result.answer, sources: result.sources },
      ]);
    } finally {
      setPending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    void askQuestion(draft);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <section id="assistant" className="section rag-section">
      <div className="section-intro">
        <p className="section-kicker">PORTFOLIO RAG ASSISTANT</p>
        <h2>Explore the work through conversation.</h2>
        <p className="rag-section-lead">
          Ask a question and get a Gemini-generated answer grounded in relevant
          portfolio details, with the sections used shown as sources.
        </p>
      </div>

      <div className="rag-layout">
        <aside className="rag-overview">
          <div className="rag-overview-icon" aria-hidden="true">
            <Sparkles size={20} />
          </div>
          <p className="rag-overview-label">RETRIEVAL-AUGMENTED GENERATION</p>
          <h3>Answers grounded in real portfolio details.</h3>
          <p>
            The assistant finds relevant portfolio sections about services, skills,
            projects, and contact paths before Gemini writes its answer.
          </p>
          <ul>
            <li>Ranked portfolio retrieval</li>
            <li>Source labels with every answer</li>
            <li>Private server-side Gemini key</li>
          </ul>
          <span className="rag-model-note">Portfolio retrieval + Gemini Flash-Lite</span>
        </aside>

        <div className="rag-chat-panel">
          <div className="rag-chat-header">
            <div className="rag-bot-mark" aria-hidden="true">
              <Bot size={19} />
            </div>
            <div>
              <h3>Portfolio assistant</h3>
              <p><span className="rag-online-dot" /> Grounded in portfolio content</p>
            </div>
          </div>

          <div
            ref={messagesContainerRef}
            className="rag-messages"
            role="log"
            aria-label="Conversation with the portfolio assistant"
            aria-live="polite"
            aria-busy={pending}
          >
            {messages.map((message, index) => (
              <article
                key={`${message.role}-${index}`}
                className={`rag-message rag-message--${message.role}`}
              >
                {message.role === 'assistant'
                  ? <AssistantMarkdown content={message.content} />
                  : <p>{message.content}</p>}
                {message.sources?.length > 0 && (
                  <div className="rag-sources" aria-label="Answer sources">
                    <span>Sources</span>
                    {message.sources.map((source) => (
                      <span className="rag-source" key={source}>{source}</span>
                    ))}
                  </div>
                )}
              </article>
            ))}
            {pending && (
              <div className="rag-message rag-message--assistant rag-loading" role="status">
                <span className="rag-loading-dots" aria-hidden="true"><i /><i /><i /></span>
                Searching the portfolio…
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="rag-suggestions" aria-label="Suggested questions">
              {suggestedQuestions.map((question) => (
                <button
                  type="button"
                  className="rag-suggestion"
                  key={question}
                  onClick={() => void askQuestion(question)}
                  disabled={pending}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <form className="rag-composer" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="rag-question">Ask about the portfolio</label>
            <textarea
              id="rag-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about projects, skills, or services…"
              maxLength={700}
              rows={2}
              disabled={pending}
            />
            <button type="submit" aria-label="Send question" disabled={pending || !draft.trim()}>
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
          {error && <p className="rag-error" role="alert">{error}</p>}
          <p className="rag-disclaimer">Answers are limited to the information published on this portfolio.</p>
        </div>
      </div>
    </section>
  );
};

export default RagAssistant;
