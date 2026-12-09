'use client';

import { useState } from 'react';

function pageUrl() {
  return document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? window.location.href;
}

export function PageSharing() {
  const [status, setStatus] = useState('');
  const [manualLink, setManualLink] = useState('');

  async function copyLink() {
    const url = pageUrl();
    setManualLink('');
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Link copied.');
    } catch {
      setManualLink(url);
      setStatus('Select and copy the link below.');
    }
  }

  async function share() {
    if (typeof navigator.share !== 'function') {
      setManualLink(pageUrl());
      setStatus('Copy the link and paste it into your messaging app.');
      return;
    }

    setStatus('');
    setManualLink('');
    try {
      await navigator.share({ title: document.title, url: pageUrl() });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setManualLink(pageUrl());
      setStatus('Copy the link and paste it into your messaging app.');
    }
  }

  return <section className="page-sharing" aria-label="Share this page">
    <div className="page-sharing-actions">
      <strong>Share this page</strong>
      <button type="button" onClick={() => window.open('https://wa.me/?text=' + encodeURIComponent(pageUrl()), '_blank', 'noopener,noreferrer')}>WhatsApp</button>
      <button type="button" onClick={() => {
        const separator = /iPad|iPhone|iPod/.test(navigator.userAgent) ? '&' : '?';
        window.location.href = 'sms:' + separator + 'body=' + encodeURIComponent(pageUrl());
      }}>Text message</button>
      <button type="button" onClick={share}>More apps</button>
      <button type="button" onClick={copyLink}>Copy link</button>
    </div>
    <div role="status">{status}</div>
    {manualLink && <label>Page link<input readOnly value={manualLink} onFocus={(event) => event.currentTarget.select()} /></label>}
  </section>;
}
