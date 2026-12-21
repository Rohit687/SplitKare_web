import { useState } from 'react';
import { formatINR } from '../../lib/format';

const rows = [
  { name: 'Rohan pays Aisha', amount: 2140 },
  { name: 'Meera pays Aisha', amount: 2140 },
  { name: 'Dev pays Aisha', amount: 2040 },
];

export default function SettleDemo() {
  const [done, setDone] = useState(false);

  return (
    <div className={`settle-demo${done ? ' is-settled' : ''}`}>
      <p className="kicker">Settlement</p>
      <h3 className="settle-balance">{done ? 'Group balance ₹0' : 'Three payments. Then silence.'}</h3>
      {rows.map((row) => (
        <div className="mini-row" key={row.name}>
          <span>{row.name}</span>
          <strong className={done ? 'amount-pos' : ''}>{done ? 'cleared' : formatINR(row.amount)}</strong>
        </div>
      ))}
      <button className="btn btn-primary" type="button" data-magnetic style={{ marginTop: 18 }} onClick={() => setDone(true)}>
        <span>{done ? 'Settled up' : 'Record the settlements'}</span>
      </button>
    </div>
  );
}
