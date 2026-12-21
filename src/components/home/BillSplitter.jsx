import { useMemo, useState } from 'react';
import { formatINR } from '../../lib/format';

const palette = ['#1af07a', '#f3c56b', '#f0b7a4', '#c9d4ff', '#d7c4f0', '#b7e3d4'];

function splitAmount(total, friends, mode) {
  if (!friends.length) return [];
  if (mode === 'equal') {
    const base = Math.floor(total / friends.length);
    let remainder = total - base * friends.length;
    return friends.map((friend) => {
      const extra = remainder > 0 ? 1 : 0;
      remainder -= extra;
      return { ...friend, share: base + extra };
    });
  }
  const weight = friends.reduce((sum, friend) => sum + friend.shares, 0) || 1;
  let allocated = 0;
  return friends.map((friend, index) => {
    const share = index === friends.length - 1 ? total - allocated : Math.round((total * friend.shares) / weight);
    allocated += share;
    return { ...friend, share };
  });
}

export default function BillSplitter() {
  const [amount, setAmount] = useState(4280);
  const [mode, setMode] = useState('equal');
  const [name, setName] = useState('');
  const [paidBy, setPaidBy] = useState('aisha');
  const [settled, setSettled] = useState(false);
  const [friends, setFriends] = useState([
    { id: 'aisha', name: 'Aisha', shares: 1 },
    { id: 'rohan', name: 'Rohan', shares: 1 },
    { id: 'meera', name: 'Meera', shares: 1 },
    { id: 'dev', name: 'Dev', shares: 2 },
  ]);

  const splits = useMemo(() => splitAmount(Number(amount) || 0, friends, mode), [amount, friends, mode]);
  const payer = friends.find((friend) => friend.id === paidBy) || friends[0];

  function addFriend(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const id = `${trimmed.toLowerCase()}-${Date.now()}`;
    setFriends((current) => [...current, { id, name: trimmed, shares: 1 }]);
    setName('');
    setSettled(false);
  }

  function bump(id, delta) {
    setFriends((current) =>
      current.map((friend) => (friend.id === id ? { ...friend, shares: Math.max(1, friend.shares + delta) } : friend)),
    );
    setSettled(false);
  }

  return (
    <div className="splitter">
      <div>
        <p className="kicker">03 · Interactive bill splitter</p>
        <h2>Try the split before the group chat does.</h2>
        <p className="lead">Enter a bill, add the people who shared it, and watch every rupee land on the right person.</p>

        <label className="amount-field">
          <span>₹</span>
          <input
            inputMode="numeric"
            aria-label="Bill amount in rupees"
            value={amount}
            onChange={(event) => {
              const next = event.target.value.replace(/[^\d]/g, '');
              setAmount(next === '' ? 0 : Number(next));
              setSettled(false);
            }}
          />
        </label>

        <div className="quick-amounts">
          {[860, 2400, 4280, 18600].map((value) => (
            <button key={value} type="button" onClick={() => { setAmount(value); setSettled(false); }}>
              {formatINR(value)}
            </button>
          ))}
        </div>

        <div className="mode-toggle" role="group" aria-label="Split mode">
          <button type="button" className={mode === 'equal' ? 'active' : ''} onClick={() => setMode('equal')}>Equal</button>
          <button type="button" className={mode === 'unequal' ? 'active' : ''} onClick={() => setMode('unequal')}>Unequal shares</button>
        </div>

        <div className="friend-row">
          {friends.map((friend, index) => (
            <button
              key={friend.id}
              type="button"
              className={`friend-chip${paidBy === friend.id ? ' active' : ''}`}
              onClick={() => setPaidBy(friend.id)}
            >
              <span className="avatar" style={{ background: palette[index % palette.length] }}>{friend.name.slice(0, 1)}</span>
              {friend.name}
            </button>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 10 }}>Tap a friend to mark who paid.</p>

        <form className="add-friend" onSubmit={addFriend}>
          <input className="field" value={name} onChange={(event) => setName(event.target.value)} placeholder="Add a friend" aria-label="Friend name" />
          <button className="btn btn-secondary" type="submit"><span>Add</span></button>
        </form>
      </div>

      <div className="split-result">
        <p className="kicker" style={{ color: 'rgba(243,238,228,0.62)' }}>{payer?.name || 'Someone'} paid {formatINR(Number(amount) || 0)}</p>
        <h3>{settled ? 'All square.' : 'Here is the fair split.'}</h3>
        {splits.map((friend) => (
          <div className="split-person" key={friend.id}>
            <div>
              <div>{friend.name}</div>
              {mode === 'unequal' ? (
                <div className="share-stepper">
                  <button type="button" onClick={() => bump(friend.id, -1)} aria-label={`Decrease ${friend.name} shares`}>−</button>
                  <span>{friend.shares} share{friend.shares > 1 ? 's' : ''}</span>
                  <button type="button" onClick={() => bump(friend.id, 1)} aria-label={`Increase ${friend.name} shares`}>+</button>
                </div>
              ) : (
                <small style={{ color: 'rgba(243,238,228,0.6)' }}>equal share</small>
              )}
            </div>
            <strong>{settled ? formatINR(0) : formatINR(friend.share)}</strong>
          </div>
        ))}
        <button className="btn btn-primary" type="button" data-magnetic style={{ marginTop: 22 }} onClick={() => setSettled(true)}>
          <span>{settled ? 'Settled' : 'Settle this bill'}</span>
        </button>
        <p className={`settle-note${settled ? ' is-done' : ''}`}>
          {settled ? 'The awkward “did you get my UPI?” text never has to be sent.' : 'Shares always add back up to the bill. No leftover rupee hiding in the group chat.'}
        </p>
      </div>
    </div>
  );
}
