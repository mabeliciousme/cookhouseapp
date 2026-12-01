import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BarChart3, CalendarDays, ChevronDown, Clock3, Flame, Heart, Info, MapPin, MessageSquare, Moon, Send, Star, Sun, Sunrise, Utensils } from 'lucide-react'
import { camps, meals, dishes, demoFeedback, singaporeDate } from './data'
import './style.css'

const mealIcons = { Breakfast: Sunrise, Lunch: Sun, Dinner: Moon }
const tabs = [
  ['Menu', Utensils], ['Feedback', MessageSquare], ['Dashboard', BarChart3],
]
const dateLabel = new Intl.DateTimeFormat('en-SG', {
  timeZone: 'Asia/Singapore', weekday: 'long', day: 'numeric', month: 'long',
}).format(new Date())

function useLocalState(key, initial, isValid) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key))
      return isValid(stored) ? stored : initial
    } catch {
      return initial
    }
  })
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [key, value])
  return [value, setValue, failed]
}

function CampPicker({ camp, onChange }) {
  return <label className="camp-picker">
    <MapPin size={17} />
    <span className="sr-only">Select camp</span>
    <select value={camp} onChange={event => onChange(event.target.value)}>
      {camps.map(name => <option key={name}>{name}</option>)}
    </select>
    <ChevronDown size={15} />
  </label>
}

function MealCard({ id, count, voted, onVote }) {
  const dish = dishes[id]
  return <article className="dish-card">
    <div className="dish-image">
      <img src={import.meta.env.BASE_URL + 'food/' + id + '.webp'} alt={dish.name} />
      {dish.tag && <span className="dish-tag"><Flame size={14} />{dish.tag}</span>}
    </div>
    <div className="dish-body">
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <dl className="nutrition" aria-label="Illustrative nutrition per serving">
        {dish.nutrition.map((value, index) => <div key={index}>
          <dt>{['Energy', 'Protein', 'Carbs'][index]}</dt>
          <dd>{value}<span> {index === 0 ? 'kcal' : 'g'}</span></dd>
        </div>)}
      </dl>
      <button type="button" className="vote" aria-label={'Vote for ' + dish.name} aria-pressed={voted} onClick={onVote}>
        <Heart size={17} fill={voted ? 'currentColor' : 'none'} />
        {voted ? 'Voted' : 'Vote for this meal'}
        <span>{count}</span>
      </button>
    </div>
  </article>
}

function Menu({ camp, meal, setMeal, votes, setVotes }) {
  const campIndex = camps.indexOf(camp)
  const selection = meals[meal]
  const ids = campIndex % 2 ? [...selection.dishes].reverse() : selection.dishes
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="hero-date"><CalendarDays size={16} />{dateLabel}</p>
        <h1>Today’s menu</h1>
        <p>See what’s cooking, vote for your favourites and share how your meal went.</p>
      </div>
    </section>
    <div className="meal-tabs flex" role="group" aria-label="Meal service">
      {Object.keys(meals).map(name => {
        const Icon = mealIcons[name]
        return <button type="button" key={name} aria-pressed={meal === name} onClick={() => setMeal(name)}><Icon size={19} />{name}</button>
      })}
    </div>
    <section aria-labelledby="meal-heading">
      <div className="menu-heading">
        <div>
          <h2 id="meal-heading">{meal} menu</h2>
          <p><Clock3 size={15} /> {selection.time}</p>
        </div>
        <p className="nutrition-note"><Info size={15} /> Illustrative nutrition per serving</p>
      </div>
      <div className="dish-grid grid gap-5">
        {ids.map(id => {
          const key = [camp, meal, id].join('/')
          return <MealCard key={id} id={id} voted={Boolean(votes[key])}
            count={dishes[id].votes - campIndex * 3 + Number(Boolean(votes[key]))}
            onVote={() => setVotes(previous => ({ ...previous, [key]: !previous[key] }))} />
        })}
      </div>
    </section>
  </>
}

function Feedback({ camp, initialMeal, addFeedback }) {
  const [meal, setMeal] = useState(initialMeal)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')
  function submit(event) {
    event.preventDefault()
    if (!rating) {
      setMessage('Choose a star rating to submit your feedback.')
      return
    }
    addFeedback({ camp, meal, rating, comment: comment.trim(), date: singaporeDate(), id: crypto.randomUUID?.() ?? String(Date.now()) })
    setRating(0)
    setComment('')
    setMessage('Thanks. Your feedback has been recorded.')
  }
  return <section className="subpage">
    <h1>Food feedback</h1>
    <p>How was your meal at {camp}?</p>
    <form className="panel feedback-form" onSubmit={submit}>
      <label className="form-label" htmlFor="feedback-meal">Meal service</label>
      <select id="feedback-meal" value={meal} onChange={event => setMeal(event.target.value)}>
        {Object.keys(meals).map(name => <option key={name}>{name}</option>)}
      </select>
      <fieldset>
        <legend className="form-label">Overall rating</legend>
        <div className="stars flex">
          {[1, 2, 3, 4, 5].map(value => <label key={value}>
            <input className="sr-only" type="radio" name="rating" value={value}
              checked={rating === value} onChange={() => { setRating(value); setMessage('') }} />
            <Star size={30} fill={rating >= value ? 'currentColor' : 'none'} className={rating >= value ? 'filled' : ''} />
            <span className="sr-only">{value} {value === 1 ? 'star' : 'stars'}</span>
          </label>)}
        </div>
      </fieldset>
      <label className="form-label" htmlFor="feedback-comment">Comments <span>(optional)</span></label>
      <textarea id="feedback-comment" placeholder="What worked well? What could be better?" rows="4" maxLength={500} value={comment} onChange={event => setComment(event.target.value)} />
      <button className="primary" type="submit"><Send size={17} /> Submit feedback</button>
      <p className="form-message" role="status">{message}</p>
    </form>
  </section>
}

function Dashboard({ camp, votes, feedback }) {
  const campIndex = camps.indexOf(camp)
  const voteRows = Object.entries(meals).flatMap(([meal, selection]) => selection.dishes.map(id => ({
    meal, id, count: dishes[id].votes - campIndex * 3 + Number(Boolean(votes[[camp, meal, id].join('/')])),
  }))).sort((a, b) => b.count - a.count)
  const dates = Array.from({ length: 7 }, (_, index) => singaporeDate(new Date(Date.now() - (6 - index) * 86400000)))
  const entries = [
    ...feedback.filter(entry => entry.camp === camp),
    ...demoFeedback.map((entry, index) => ({
      ...entry, id: 'sample-' + index, date: dates[6 - entry.daysAgo], sample: true,
      rating: Math.max(1, entry.rating - ((index + campIndex) % 4 === 0 && campIndex ? 1 : 0)),
    })),
  ].sort((a, b) => b.date.localeCompare(a.date))
  const average = list => list.length ? list.reduce((total, entry) => total + entry.rating, 0) / list.length : 0
  const totalVotes = voteRows.reduce((total, row) => total + row.count, 0)
  return <section className="subpage">
    <h1>Cookhouse dashboard</h1>
    <p>{camp} · Sample activity and submissions from this browser</p>
    <div className="stats grid gap-4">
      {[[Heart, 'Total votes', totalVotes], [Star, 'Average rating', average(entries).toFixed(1) + ' / 5'], [MessageSquare, 'Feedback received', entries.length]].map(([Icon, label, value]) => <div className="panel stat" key={label}><Icon size={20} /><strong>{value}</strong><span>{label}</span></div>)}
    </div>
    <div className="dashboard-grid grid gap-5">
      <section className="panel">
        <h2>Top voted meals</h2>
        <ul className="chart-list">
          {voteRows.slice(0, 5).map(row => <li key={row.meal + row.id}>
            <div><span>{dishes[row.id].name} <small>{row.meal}</small></span><strong>{row.count}</strong></div>
            <meter min="0" max={voteRows[0].count} value={row.count} aria-label={dishes[row.id].name + ' ' + row.meal + ' votes'} />
          </li>)}
        </ul>
      </section>
      <section className="panel">
        <h2>Rating trend</h2>
        <p className="muted">Average rating over the last 7 days</p>
        <ol className="trend" aria-label="Average daily ratings out of five">
          {dates.map(date => {
            const value = average(entries.filter(entry => entry.date === date))
            return <li key={date}>
              <strong>{value.toFixed(1)}</strong>
              <div className="trend-track"><div style={{ height: (value / 5 * 100) + '%' }} /></div>
              <time dateTime={date}>{new Intl.DateTimeFormat('en-SG', { weekday: 'short', timeZone: 'Asia/Singapore' }).format(new Date(date))}</time>
            </li>
          })}
        </ol>
      </section>
    </div>
    <section className="panel recent">
      <h2>Recent feedback</h2>
      <ul>{entries.slice(0, 5).map(entry => <li key={entry.id}>
        <div><strong>{entry.meal}</strong><span>{entry.rating} / 5 <Star size={15} /></span></div>
        {entry.comment && <p>{entry.comment}</p>}
        <small>{entry.sample ? 'Sample feedback' : 'This browser'} · {entry.date}</small>
      </li>)}</ul>
    </section>
  </section>
}

function App() {
  const [page, setPage] = useState('Menu')
  const [meal, setMeal] = useState('Breakfast')
  const [camp, setCamp, campFailed] = useLocalState('cookhouse.camp', camps[0], value => camps.includes(value))
  const [votes, setVotes, votesFailed] = useLocalState('cookhouse.votes', {}, value => value && !Array.isArray(value) && typeof value === 'object')
  const [feedback, setFeedback, feedbackFailed] = useLocalState('cookhouse.feedback', [], value => Array.isArray(value) && value.every(entry => entry && typeof entry.date === 'string' && Number.isInteger(entry.rating) && entry.rating >= 1 && entry.rating <= 5))
  return <>
    <header className="site-header">
      <div className="shell header-inner">
        <button type="button" className="brand" onClick={() => setPage('Menu')}>
          <span className="brand-icon"><Utensils size={21} /></span>
          <span>Cookhouse<span className="brand-accent"> Connect</span></span>
        </button>
        <nav className="navigation" aria-label="Main navigation">
          {tabs.map(([name, Icon]) => <button type="button" key={name} onClick={() => { setPage(name); window.scrollTo(0, 0) }} aria-current={page === name ? 'page' : undefined}><Icon size={18} />{name}</button>)}
        </nav>
        <CampPicker camp={camp} onChange={setCamp} />
      </div>
    </header>
    <main className="shell page">
      {(campFailed || votesFailed || feedbackFailed) && <p className="storage-warning" role="status">Browser storage is unavailable. Changes are kept for this session.</p>}
      {page === 'Menu' && <Menu camp={camp} meal={meal} setMeal={setMeal} votes={votes} setVotes={setVotes} />}
      {page === 'Feedback' && <Feedback key={camp} camp={camp} initialMeal={meal} addFeedback={entry => setFeedback(previous => [entry, ...previous])} />}
      {page === 'Dashboard' && <Dashboard camp={camp} votes={votes} feedback={feedback} />}
      <footer className="footer"><Utensils size={15} /> Cookhouse Connect <span>Demo prototype · Synthetic data</span></footer>
    </main>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
