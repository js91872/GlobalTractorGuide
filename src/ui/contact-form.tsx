'use client';

import { useState, type FormEvent } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <>
    <form onSubmit={submit} onChange={() => setSubmitted(false)}>
      <label>Name<input autoComplete="name" required maxLength={100} /></label>
      <label>Email address<input type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Topic<select required defaultValue=""><option value="" disabled>Choose a topic</option><option>Tractor specification correction</option><option>Manual or source suggestion</option><option>Website or calculator issue</option><option>Rights or privacy enquiry</option><option>General enquiry</option></select></label>
      <label>Page URL (optional)<input type="url" maxLength={300} /></label>
      <label>Message<textarea rows={6} required maxLength={1500} /></label>
      <div><button type="submit">Submit message</button></div>
    </form>
    <div role="status">{submitted && <p>Thanks! The form was completed successfully. To send your message, email us directly.</p>}</div>
  </>;
}
