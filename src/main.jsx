import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
import Banner from './Banner'
import GiftDialog from './GiftDialog'
import {gifts} from './catalog'
import './styles.css'

function GiftCard({gift, onChoose}) {
  return <button className={gift.sheet} onClick={() => onChoose(gift)}>
    <i aria-hidden="true" style={{'--pos': gift.position}}>
      {gift.sheet === 'voucher' && <div>amazon
        <svg viewBox="0 0 110 22"><path d="M7 2 Q48 31 99 6 Q52 39 7 2 M88 5 Q108 -2 101 17 L104 4 Z" fill="#ffad32"/></svg>
        <small>GIFT CARD</small>
      </div>}
    </i>
    {gift.name}<span>Select gift →</span>
  </button>
}

function App() {
  const [category, filter] = useState('All gifts')
  const [selected, select] = useState(null)
  const items = gifts
  return <>
    <Banner/>
    <main id="gifts">
      <h2>Choose your gift</h2>
      <p>Choose one gift from our New Year collection.</p>
          <aside>{['All gifts', ...new Set(items.map(g => g.category))].map(label =>
            <button key={label} aria-pressed={category === label} onClick={() => filter(label)}>{label}</button>)}</aside>
          <article>{items.filter(g => category === 'All gifts' || g.category === category)
            .map(g => <GiftCard key={g.id} gift={g} onChoose={select}/>)}</article>

      <small>Select the Gifts and Fill the details </small>
    </main>
    {selected && <GiftDialog gift={selected} close={() => select(null)}/>}
  </>
}
createRoot(document.getElementById('root')).render(<App/>)

