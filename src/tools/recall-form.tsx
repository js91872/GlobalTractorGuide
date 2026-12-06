'use client';

import { useState } from 'react';
import { deereRecallPage, recallRangeMatch, recallModels, recallsForModel } from './recalls';

export default function RecallForm() {
  const [model, setModel] = useState('');
  const [pin, setPin] = useState('');
  const notices = recallsForModel(model);
  const hasPublishedRange = notices.some((notice) => notice.ranges?.[model]);

  return <>
    <label htmlFor="recall-model">John Deere tractor model</label>
    <select id="recall-model" value={model} onChange={(event) => { setModel(event.currentTarget.value); setPin(''); }}>
      <option value="">Choose a model</option>
      {recallModels.map((name) => <option key={name}>{name}</option>)}
      <option value="other">Other model</option>
    </select>
    {hasPublishedRange && <label>Full tractor PIN (optional)
      <input type="text" maxLength={24} value={pin} onChange={(event) => setPin(event.currentTarget.value)} autoComplete="off" spellCheck={false} />
    </label>}
    <div role="status" className="results">
      {notices.map((notice) => {
        const range = notice.ranges?.[model];
        const match = range && pin.trim() ? recallRangeMatch(range, pin) : null;
        return <section key={notice.id}>
        <h2>{notice.title}</h2>
        <p>CPSC recall {notice.id} · <time dateTime={notice.date}>{notice.displayDate}</time></p>
        <p>{notice.hazard}</p>
        {range && <p>Published serial range for {model}: {range.join('–')}.</p>}
        {match === 'invalid' && <p>Enter the complete 17-character PIN beginning with 1LV and ending in six digits.</p>}
        {match === 'within' && <p>The PIN falls within the published range for the selected model. Confirm the model and repair status with Deere.</p>}
        {match === 'outside' && <p>The PIN falls outside the published range for this notice and selected model. Check with Deere for other notices.</p>}
        <p><a href={deereRecallPage}>Check your PIN with John Deere</a> · <a href={notice.url}>Read the official CPSC notice and remedy</a></p>
      </section>;
      })}
      {model && notices.length === 0 && <p>No matching notice in our records. <a href={deereRecallPage}>Check with John Deere</a> or contact the relevant manufacturer.</p>}
    </div>
  </>;
}
