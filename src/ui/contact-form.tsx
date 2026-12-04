'use client';

import { useState, type FormEvent } from 'react';

export default function ContactForm({ email }: { email: string }) {
  const [draft, setDraft] = useState('');
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? '').trim();
    const subject = 'Global Tractor Guide: ' + read('topic');
    const body = [read('message'), '', 'Name: ' + read('name'), 'Reply email: ' + read('reply'), ...(read('page') ? ['Page: ' + read('page')] : [])].join('\r\n');
    setDraft('mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body));
  }

  return <>
    <form onSubmit={prepare} onChange={() => setDraft('')}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email address<input name="reply" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Topic<select name="topic" required defaultValue=""><option value="" disabled>Choose a topic</option><option>Tractor specification correction</option><option>Manual or source suggestion</option><option>Website or calculator issue</option><option>Rights or privacy enquiry</option><option>General enquiry</option></select></label>
      <label>Page URL (optional)<input name="page" type="url" maxLength={300} /></label>
      <label>Message<textarea name="message" rows={6} required maxLength={1500} /></label>
      <div><button type="submit">Prepare email</button></div>
    </form>
    {draft && <p role="status">Your draft is ready. <a href={draft}>Open email draft</a> to review and send it.</p>}
  </>;
}
