import { useState } from 'react';

export default function FaqList({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="steps">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div className="faq-item" key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : index)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                fontWeight: 800,
              }}
            >
              <span>{item.q}</span>
              <span>{open ? '–' : '+'}</span>
            </button>
            {open ? <p className="muted">{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
