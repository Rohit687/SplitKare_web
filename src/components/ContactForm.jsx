import { useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', topic: 'General', message: '' });

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-card">
        <h3>Thanks, {form.name || 'there'}.</h3>
        <p className="muted">
          Your note is ready. Email us at hello@splitkare.app and we will get back to you.
        </p>
        <a className="btn btn-primary" href={`mailto:hello@splitkare.app?subject=${encodeURIComponent(form.topic)}&body=${encodeURIComponent(form.message)}`}>
          Open email
        </a>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <label>
        Name
        <input className="field" name="name" value={form.name} onChange={update} required />
      </label>
      <label>
        Email
        <input className="field" type="email" name="email" value={form.email} onChange={update} required />
      </label>
      <label>
        Topic
        <select className="field" name="topic" value={form.topic} onChange={update}>
          <option>General</option>
          <option>App support</option>
          <option>Partnership</option>
          <option>Press</option>
        </select>
      </label>
      <label>
        Message
        <textarea className="field" name="message" rows="5" value={form.message} onChange={update} required />
      </label>
      <button className="btn btn-primary" type="submit" data-magnetic style={{ marginTop: 8 }}>
        <span>Send message</span>
      </button>
    </form>
  );
}
