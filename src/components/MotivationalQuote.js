import React, { useEffect, useState } from 'react';
import { fetchMotivationalQuote } from '../services/quoteService';
import '../styles/Quote.css';

const MotivationalQuote = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const q = await fetchMotivationalQuote();
    setQuote(q);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="quote-container">
        <div className="quote-card tech-quote-card">
          <div className="card-header"><h3>Motivational Quote</h3></div>
          <p className="loading-text">Loading inspiration...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="quote-container">
      <div className="quote-card tech-quote-card">
        <div className="card-header"><h3>Motivational Quote</h3></div>
        <div className="quote-content">
          <blockquote className="tech-quote">“{quote.content}”</blockquote>
          <cite className="quote-author">— {quote.author || 'Unknown'}</cite>
        </div>
        <div className="quote-controls">
          <button className="btn btn-outline" onClick={load}>
            <span className="btn-text">New Quote</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MotivationalQuote;
