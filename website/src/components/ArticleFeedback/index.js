import React, {useState} from 'react';
import styles from './styles.module.css';

const repositoryIssuesUrl =
  'https://github.com/AgentFoundryAI/multi-agent-systems/issues/new';

export default function ArticleFeedback({articleTitle}) {
  const [feedback, setFeedback] = useState('');

  function submitFeedback(event) {
    event.preventDefault();
    const title = encodeURIComponent(`Article feedback: ${articleTitle}`);
    const body = encodeURIComponent(
      `What was not clear in "${articleTitle}"?\n\n${feedback.trim()}`,
    );
    window.open(
      `${repositoryIssuesUrl}?title=${title}&body=${body}`,
      '_blank',
      'noopener,noreferrer',
    );
  }

  return (
    <aside className={styles.feedback} aria-labelledby="article-feedback-title">
      <h2 id="article-feedback-title">What was not clear?</h2>
      <form onSubmit={submitFeedback}>
        <label htmlFor="article-feedback-input">Your answer</label>
        <textarea
          id="article-feedback-input"
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="Tell us what needs a clearer explanation..."
        />
        <button
          className="button button--primary"
          type="submit"
          disabled={!feedback.trim()}>
          Send feedback
        </button>
      </form>
      <small>You can write here. GitHub opens only when you submit.</small>
    </aside>
  );
}
