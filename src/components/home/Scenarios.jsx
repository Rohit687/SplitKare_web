import { useMemo, useState } from 'react';
import { formatINR } from '../../lib/format';

const scenes = [
  {
    id: 'goa',
    label: 'Goa trips',
    kicker: 'Four friends, one villa',
    title: 'The trip can be messy. The ledger cannot.',
    copy: 'Log the villa on day one, the scooters on day two, and the shack dinner when the bill arrives. Settle before the train home.',
    people: ['Aisha', 'Rohan', 'Meera', 'Dev'],
    expenses: [
      { label: 'Villa, 3 nights', amount: 18600, paidBy: 'Aisha' },
      { label: 'Scooters', amount: 2400, paidBy: 'Rohan' },
      { label: 'Beach shack dinner', amount: 4280, paidBy: 'Meera' },
    ],
  },
  {
    id: 'flat',
    label: 'Flatmates',
    kicker: 'Rent, Wi-Fi, and the maid',
    title: 'The flat runs on repeating bills.',
    copy: 'Set rent and household costs once. Split the bigger room by shares. Keep the electricity conversation attached to a meter reading, not a mood.',
    people: ['Nina', 'Kabir', 'Sara'],
    expenses: [
      { label: 'Rent', amount: 36000, paidBy: 'Nina' },
      { label: 'Wi-Fi', amount: 999, paidBy: 'Kabir' },
      { label: 'Maid', amount: 4500, paidBy: 'Sara' },
    ],
  },
  {
    id: 'couple',
    label: 'Couples',
    kicker: 'Shared home, different incomes',
    title: 'Equal is optional. Clear is not.',
    copy: 'Split groceries equally, or use percentages when one partner earns more. The balance stays visible, so money talks stay short.',
    people: ['Ananya', 'Vikram'],
    expenses: [
      { label: 'Groceries', amount: 6200, paidBy: 'Ananya' },
      { label: 'Electricity', amount: 2800, paidBy: 'Vikram' },
      { label: 'Weekend dinner', amount: 3100, paidBy: 'Ananya' },
    ],
  },
  {
    id: 'office',
    label: 'Office lunches',
    kicker: 'The team order',
    title: 'One person paid. Everyone ate.',
    copy: 'Drop the lunch bill in the office group, split it across whoever ordered, and settle on Friday without a spreadsheet chase.',
    people: ['Riya', 'Aman', 'Leela', 'Omar'],
    expenses: [
      { label: 'Thursday thali order', amount: 1680, paidBy: 'Riya' },
      { label: 'Filter coffee', amount: 420, paidBy: 'Aman' },
      { label: 'Client lunch', amount: 5400, paidBy: 'Leela' },
    ],
  },
  {
    id: 'party',
    label: 'House parties',
    kicker: 'Ice, snacks, and a speaker rental',
    title: 'The party ends. The IOUs should too.',
    copy: 'Add the hosts, the last-minute grocery run, and the cake. Splitkare keeps the night fun and the morning math quiet.',
    people: ['Zoya', 'Harsh', 'Mira', 'Neil', 'Tara'],
    expenses: [
      { label: 'Snacks and ice', amount: 2400, paidBy: 'Zoya' },
      { label: 'Cake', amount: 1500, paidBy: 'Mira' },
      { label: 'Speaker rental', amount: 2200, paidBy: 'Harsh' },
    ],
  },
];

function balancesFor(scene) {
  const totals = Object.fromEntries(scene.people.map((person) => [person, 0]));
  scene.expenses.forEach((expense) => {
    const share = expense.amount / scene.people.length;
    scene.people.forEach((person) => {
      totals[person] -= share;
    });
    totals[expense.paidBy] += expense.amount;
  });
  return scene.people.map((person) => ({ person, value: Math.round(totals[person]) }));
}

export default function Scenarios() {
  const [active, setActive] = useState(scenes[0].id);
  const [settled, setSettled] = useState(false);
  const scene = scenes.find((item) => item.id === active) || scenes[0];
  const balances = useMemo(() => balancesFor(scene), [scene]);
  const total = scene.expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="scenario-shell">
      <div className="scenario-tabs" role="tablist" aria-label="Real-life scenarios">
        {scenes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === active}
            className={item.id === active ? 'active' : ''}
            onClick={() => {
              setActive(item.id);
              setSettled(false);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="scenario-stage" data-scene={scene.id}>
        <div>
          <p className="kicker">{scene.kicker}</p>
          <h3>{scene.title}</h3>
          <p className="lead">{scene.copy}</p>
          <p className="muted" style={{ marginTop: 18 }}>Group total {formatINR(total)}</p>
        </div>
        <div className="scenario-ledger">
          {scene.expenses.map((expense) => (
            <div className="mini-row" key={expense.label}>
              <span>{expense.label}<br /><small className="muted">{expense.paidBy} paid</small></span>
              <strong>{formatINR(expense.amount)}</strong>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            {balances.map((row) => (
              <div className="mini-row" key={row.person}>
                <span>{row.person}</span>
                <strong className={settled || row.value === 0 ? 'amount-pos' : row.value > 0 ? 'amount-pos' : 'amount-neg'}>
                  {settled ? 'settled' : row.value > 0 ? `gets ${formatINR(row.value)}` : row.value < 0 ? `owes ${formatINR(Math.abs(row.value))}` : 'even'}
                </strong>
              </div>
            ))}
          </div>
          <button className="btn btn-ink" type="button" style={{ marginTop: 18 }} onClick={() => setSettled(true)}>
            <span>{settled ? 'Balances cleared' : 'Settle this group'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
