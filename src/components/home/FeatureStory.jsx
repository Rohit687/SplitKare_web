import { useEffect, useState } from 'react';

const previews = {
  splits: (
    <>
      <p className="kicker" style={{ color: 'rgba(243,238,228,0.6)' }}>Dinner · ₹4,280</p>
      <h3 style={{ color: '#f3eee4' }}>Who had what</h3>
      <div className="mini-row"><span>Equal, 4 people</span><strong>₹1,070</strong></div>
      <div className="mini-row"><span>Meera, 2 shares</span><strong>₹1,712</strong></div>
      <div className="preview-bar"><span style={{ width: '68%' }} /></div>
    </>
  ),
  groups: (
    <>
      <p className="kicker" style={{ color: 'rgba(243,238,228,0.6)' }}>Your groups</p>
      <h3 style={{ color: '#f3eee4' }}>Three ledgers</h3>
      <div className="mini-row"><span>Flat 4B</span><strong>₹12,400</strong></div>
      <div className="mini-row"><span>Goa, March</span><strong>₹25,280</strong></div>
      <div className="mini-row"><span>Friday lunch</span><strong>₹1,680</strong></div>
    </>
  ),
  recurring: (
    <>
      <p className="kicker" style={{ color: 'rgba(243,238,228,0.6)' }}>Repeats monthly</p>
      <h3 style={{ color: '#f3eee4' }}>1st of the month</h3>
      <div className="mini-row"><span>Rent</span><strong>₹36,000</strong></div>
      <div className="mini-row"><span>Wi-Fi</span><strong>₹999</strong></div>
      <div className="mini-row"><span>Maid</span><strong>₹4,500</strong></div>
    </>
  ),
  receipts: (
    <>
      <p className="kicker" style={{ color: 'rgba(243,238,228,0.6)' }}>Attached</p>
      <h3 style={{ color: '#f3eee4' }}>Beach shack</h3>
      <div className="mini-row"><span>Receipt photo</span><strong>saved</strong></div>
      <div className="mini-row"><span>Note</span><strong>Dev skipped prawns</strong></div>
      <div className="mini-row"><span>Category</span><strong>Food</strong></div>
    </>
  ),
  balances: (
    <>
      <p className="kicker" style={{ color: 'rgba(243,238,228,0.6)' }}>Running total</p>
      <h3 style={{ color: '#f3eee4' }}>You are owed</h3>
      <div className="mini-row"><span>Rohan</span><strong className="amount-pos">₹2,140</strong></div>
      <div className="mini-row"><span>Meera</span><strong className="amount-pos">₹860</strong></div>
      <div className="mini-row"><span>Group</span><strong>₹3,000</strong></div>
    </>
  ),
  settlements: (
    <>
      <p className="kicker" style={{ color: 'rgba(243,238,228,0.6)' }}>UPI recorded</p>
      <h3 style={{ color: '#f3eee4' }}>Back to zero</h3>
      <div className="mini-row"><span>Rohan paid you</span><strong className="amount-pos">₹2,140</strong></div>
      <div className="mini-row"><span>Balance</span><strong>₹0</strong></div>
      <div className="preview-bar"><span style={{ width: '100%' }} /></div>
    </>
  ),
};

export default function FeatureStory({ features }) {
  const [active, setActive] = useState(features[0]?.id);

  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll('[data-feature]'));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.dataset?.feature) setActive(visible.target.dataset.feature);
      },
      { threshold: [0.35, 0.6], rootMargin: '-20% 0px -35% 0px' },
    );
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.querySelectorAll('[data-feature]').forEach((block) => {
      block.classList.toggle('is-active', block.dataset.feature === active);
    });
  }, [active]);

  return (
    <div className="features-story">
      <div>
        {features.map((feature) => (
          <article className="feature-block" data-feature={feature.id} key={feature.id}>
            <p className="kicker">{feature.kicker}</p>
            <h3>{feature.title}</h3>
            <p className="lead">{feature.text}</p>
          </article>
        ))}
      </div>
      <div className="feature-preview">
        <div className="preview-card">{previews[active] || previews.splits}</div>
      </div>
    </div>
  );
}
