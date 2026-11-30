import { useEffect, useState } from 'react'
import { FallingLeaves } from 'falling-leaves/react'
import './App.css'

const rituals = [
  {
    id: 'tea',
    number: '01',
    title: 'Put the kettle on',
    description: 'Let the water take its time. So can you.',
    detail: 'While it warms, unclench your jaw. Drop your shoulders. Take three slow breaths before the first sip.',
    duration: '3 MINUTES',
  },
  {
    id: 'walk',
    number: '02',
    title: 'Take the long way',
    description: 'There is no shortcut to noticing.',
    detail: 'Leave your phone in your pocket and walk one block farther. Find one small thing you would have hurried past.',
    duration: '10 MINUTES',
  },
  {
    id: 'write',
    number: '03',
    title: 'Leave a little note',
    description: 'Catch a thought before it blows away.',
    detail: 'Write down one thing you want to remember about today. No need to make it beautiful. Just make it yours.',
    duration: '2 MINUTES',
  },
]

const leafMoods = [
  {
    id: 'still',
    label: 'Still air',
    note: 'A quiet drift',
    symbol: '◌',
    count: 12,
    size: [10, 20],
    speed: [0.35, 0.8],
    wind: [-0.12, 0.12],
    sway: [0.3, 0.7],
    rotationSpeed: [-0.6, 0.6],
    shapes: ['ginkgo', 'birch'],
    colors: ['#c78c52', '#e4bc70', '#a96e49'],
    nightColors: ['#df9b6b', '#f0ce88', '#c88560'],
    opacity: 0.62,
  },
  {
    id: 'breeze',
    label: 'Soft breeze',
    note: 'The autumn usual',
    symbol: '⌁',
    count: 42,
    size: [15, 29],
    speed: [0.75, 1.55],
    wind: [-0.75, 0.9],
    sway: [0.8, 1.65],
    rotationSpeed: [-2, 2],
    shapes: ['maple', 'ginkgo', 'oak'],
    colors: ['#bd5539', '#df8748', '#e7b65f', '#9c4938', '#d2a35a'],
    nightColors: ['#d97852', '#efb86d', '#f0d28e', '#bd684b'],
    opacity: 0.88,
  },
  {
    id: 'gust',
    label: 'A little wild',
    note: 'Let it all fall',
    symbol: '✳',
    count: 54,
    size: [15, 32],
    speed: [0.9, 1.8],
    wind: [-1.1, 1.1],
    sway: [0.8, 1.8],
    rotationSpeed: [-2.5, 2.5],
    shapes: ['maple', 'oak', 'ginkgo', 'oval'],
    colors: ['#a73d2b', '#c65334', '#e08142', '#e5ae51', '#7e4434'],
    nightColors: ['#cf6745', '#e99a5c', '#f2c879', '#a95b42'],
    opacity: 0.9,
  },
]

function Landscape() {
  return (
    <svg
      className="landscape"
      viewBox="0 0 720 680"
      role="img"
      aria-label="A quiet autumn sunset over rolling hills and a golden tree"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#f4b77a" />
          <stop offset=".48" stopColor="#d97954" />
          <stop offset="1" stopColor="#603e45" />
        </linearGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff0bd" />
          <stop offset="1" stopColor="#f4bd75" />
        </linearGradient>
        <linearGradient id="hill" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#79604b" />
          <stop offset="1" stopColor="#3c4440" />
        </linearGradient>
        <linearGradient id="foreground" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#41493e" />
          <stop offset="1" stopColor="#222f2d" />
        </linearGradient>
        <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="25" />
        </filter>
      </defs>
      <rect width="720" height="680" fill="url(#sky)" />
      <circle cx="460" cy="275" r="118" fill="#ffdca2" opacity=".28" filter="url(#glow)" />
      <circle cx="460" cy="275" r="74" fill="url(#sun)" />
      <path d="M0 390 120 330l92 54 130-117 108 105 93-61 177 91v278H0Z" fill="#a86750" opacity=".65" />
      <path d="M0 450c131-83 229-75 342-19 108 54 215 27 378-56v305H0Z" fill="url(#hill)" />
      <path d="M0 510c131-58 242-51 355 16 117 70 232 47 365-26v180H0Z" fill="url(#foreground)" />
      <path d="M91 680c52-76 82-136 97-220 9-52 8-101 3-143 22 58 31 117 27 174-4 60-19 124-47 189Z" fill="#302e29" />
      <path d="M201 362c-42-9-67-36-80-78 39 5 66 29 80 78Zm7-23c-7-52 11-90 54-119 8 44-10 84-54 119Zm-13-37c-47-21-69-57-67-108 43 20 65 56 67 108Zm24 11c21-47 57-68 108-64-20 42-56 64-108 64Zm-26-44c-34-36-41-77-21-125 33 34 40 75 21 125Z" fill="#dc9158" />
      <path d="M197 291c-7-56 11-93 54-122" fill="none" stroke="#f0bd76" strokeWidth="4" opacity=".65" />
      <path d="M122 681c95-26 200-20 298 7" fill="none" stroke="#a98a62" strokeWidth="2" opacity=".35" />
      <g fill="#e5b477" opacity=".8">
        <circle cx="530" cy="505" r="3" /><circle cx="562" cy="490" r="2" />
        <circle cx="500" cy="527" r="2" /><circle cx="605" cy="467" r="3" />
      </g>
    </svg>
  )
}

function RitualArtwork({ type }) {
  if (type === 'tea') {
    return (
      <div className="ritual-art ritual-art--tea" aria-hidden="true">
        <span className="tea-sun" />
        <span className="tea-steam tea-steam--one" />
        <span className="tea-steam tea-steam--two" />
        <svg className="tea-cup" viewBox="0 0 220 160">
          <path d="M48 54h112l-12 75a16 16 0 0 1-16 13H77a16 16 0 0 1-16-13L48 54Z" fill="#f3e8d2" />
          <path d="M159 69h20a23 23 0 0 1 0 46h-26" fill="none" stroke="#f3e8d2" strokeWidth="11" />
          <path d="M39 54h130" stroke="#fff9ee" strokeWidth="8" strokeLinecap="round" />
          <path d="M77 91c15 8 38 8 54 0" fill="none" stroke="#a95e43" strokeWidth="3" opacity=".55" />
        </svg>
        <span className="ritual-art-caption">A WARM CUP & A WINDOW</span>
      </div>
    )
  }

  if (type === 'walk') {
    return (
      <div className="ritual-art ritual-art--walk" aria-hidden="true">
        <span className="walk-sun" />
        <svg className="walk-hills" viewBox="0 0 420 230" preserveAspectRatio="xMidYMax slice">
          <path d="M0 112 78 52l53 44 60-70 74 75 48-40 107 64v65H0Z" fill="#bd7652" opacity=".82" />
          <path d="M0 147c74-48 141-44 216-4 79 42 129 25 204-16v103H0Z" fill="#6a6e53" />
          <path d="M0 184c96-34 153-24 229 9s123 18 191-11v48H0Z" fill="#3c4b40" />
          <path d="M53 230c20-48 34-82 38-126 3-29 1-51-2-67 13 30 18 56 17 82-1 35-10 72-28 111Z" fill="#39382f" />
          <path d="M90 74c-22-6-34-22-37-47 21 5 34 20 37 47Zm9-12c-1-26 9-45 32-57 2 23-8 43-32 57Zm-11-8c-23-13-32-32-26-56 21 12 30 31 26 56Zm15 3c13-21 32-29 57-23-13 20-32 28-57 23Z" fill="#d89a57" />
          <path d="M154 230c28-33 53-51 85-65" fill="none" stroke="#d7bb8d" strokeWidth="2" opacity=".8" />
        </svg>
        <span className="ritual-art-caption">NO PARTICULAR PLACE TO BE</span>
      </div>
    )
  }

  return (
    <div className="ritual-art ritual-art--write" aria-hidden="true">
      <span className="write-orbit write-orbit--one" />
      <span className="write-orbit write-orbit--two" />
      <div className="notebook">
        <span className="notebook-date">TODAY, I NOTICED</span>
        <span className="notebook-line" />
        <span className="notebook-line" />
        <span className="notebook-line notebook-line--short" />
        <span className="notebook-flower">✳</span>
      </div>
      <span className="ritual-art-caption">A PAGE THAT'S ONLY YOURS</span>
    </div>
  )
}

function App() {
  const [leafMoodId, setLeafMoodId] = useState('breeze')
  const [selectedRitual, setSelectedRitual] = useState(rituals[0])
  const [pauseComplete, setPauseComplete] = useState(false)
  const [nightMode, setNightMode] = useState(false)
  const leafMood = leafMoods.find((mood) => mood.id === leafMoodId)

  useEffect(() => {
    document.documentElement.dataset.theme = nightMode ? 'night' : 'day'
  }, [nightMode])

  function chooseRitual(ritual) {
    setSelectedRitual(ritual)
    setPauseComplete(false)
  }

  return (
    <main className="page-shell">
      <FallingLeaves
        key={leafMood.id}
        fullScreen
        count={leafMood.count}
        size={leafMood.size}
        speed={leafMood.speed}
        wind={leafMood.wind}
        sway={leafMood.sway}
        rotationSpeed={leafMood.rotationSpeed}
        shapes={leafMood.shapes}
        colors={nightMode ? leafMood.nightColors : leafMood.colors}
        opacity={leafMood.opacity}
        zIndex={4}
        respectReducedMotion
      />

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Golden Hour home">
          <span className="wordmark-mark" aria-hidden="true">✳</span>
          golden hour
        </a>
        <span className="header-note">AN AUTUMN JOURNAL · VOL. 03</span>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#rituals">THE LITTLE RITUALS</a>
          <a href="#field-note">A NOTE TO KEEP <span aria-hidden="true">↗</span></a>
        </nav>
        <button
          className="mode-toggle"
          type="button"
          aria-label={nightMode ? 'Switch to day mode' : 'Switch to night mode'}
          aria-pressed={nightMode}
          onClick={() => setNightMode((current) => !current)}
        >
          {nightMode ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
            </svg>
          )}
          <span>{nightMode ? 'DAY MODE' : 'NIGHT MODE'}</span>
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A NOTE FROM THE IN-BETWEEN</p>
          <h1>A softer<br />season starts<br /><em>here.</em></h1>
          <p className="hero-description">
            For the days that ask you to do less, look closer, and remember
            there is nowhere else you need to be.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#rituals">
              Find a small pause <span aria-hidden="true">↓</span>
            </a>
            <a className="leaf-button" href="#leaf-weather">
              <span className="leaf-button-icon" aria-hidden="true">✳</span>
              Set the leaf mood
            </a>
          </div>
          <div className="little-note">
            <span className="note-rule" />
            <span>Take a breath. You’re right on time.</span>
          </div>
          <div className="hero-index"><span>ISSUE NO. 03</span><span>THE SOFT SEASON</span></div>
        </div>

        <div className="art-wrap">
          <div className="art-frame">
            <Landscape />
            <div className="art-grain" />
            <div className="art-caption">
              <span>THE QUIET HOURS</span>
              <span>42° 21&apos; N&nbsp; · &nbsp;72° 31&apos; W</span>
            </div>
          </div>
          <div className="art-stamp" aria-hidden="true">
            <span>GOLDEN</span>
            <span>HOUR</span>
            <span className="stamp-star">✳</span>
          </div>
          <span className="art-side-note">SOMEWHERE IN OCTOBER</span>
          <span className="art-index">A STUDY IN LETTING GO <span>✳</span></span>
        </div>
      </section>

      <section className="leaf-weather" id="leaf-weather" aria-labelledby="leaf-weather-title">
        <div className="weather-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE WEATHER</p>
          <h2 id="leaf-weather-title">How should it fall?</h2>
          <p>The season is yours to set.</p>
        </div>
        <div className="weather-options" role="group" aria-label="Choose the falling-leaf mood">
          {leafMoods.map((mood) => (
            <button
              className={`weather-option${leafMoodId === mood.id ? ' is-active' : ''}`}
              key={mood.id}
              type="button"
              aria-pressed={leafMoodId === mood.id}
              onClick={() => setLeafMoodId(mood.id)}
            >
              <span className="weather-symbol" aria-hidden="true">{mood.symbol}</span>
              <span className="weather-option-copy">
                <span className="weather-option-title">{mood.label}</span>
                <span className="weather-option-note">{mood.note}</span>
              </span>
              <span className="weather-option-check" aria-hidden="true">{leafMoodId === mood.id ? '✓' : '↗'}</span>
            </button>
          ))}
        </div>
        <p className="visually-hidden" aria-live="polite">
          Leaves set to {leafMood.label.toLowerCase()}.
        </p>
      </section>

      <div className="season-strip" aria-label="A few reminders">
        <span>TAKE THE LONG WAY HOME</span><i>✳</i>
        <span>NOTICE WHAT IS STILL HERE</span><i>✳</i>
        <span>LET THE LIGHT FIND YOU</span><i>✳</i>
        <span className="strip-repeat" aria-hidden="true">TAKE THE LONG WAY HOME <i>✳</i> NOTICE WHAT IS STILL HERE <i>✳</i></span>
      </div>

      <section className="ritual-section" id="rituals">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> 01 / A GENTLER KIND OF TO-DO LIST</p>
            <h2>Small rituals.<br /><em>Softer days.</em></h2>
          </div>
          <p className="section-intro">
            Nothing to master. Nowhere to get to.<br />
            Just a few ways back to yourself.
          </p>
        </div>

        <div className="ritual-grid">
          {rituals.map((ritual) => (
            <button
              className={`ritual-card${selectedRitual.id === ritual.id ? ' is-selected' : ''}`}
              key={ritual.id}
              type="button"
              aria-pressed={selectedRitual.id === ritual.id}
              onClick={() => chooseRitual(ritual)}
            >
              <RitualArtwork type={ritual.id} />
              <span className="ritual-card-meta"><span>{ritual.number} / A SMALL PAUSE</span><span>{ritual.duration}</span></span>
              <span className="ritual-card-title">{ritual.title}</span>
              <span className="ritual-card-copy">{ritual.description}</span>
              <span className="ritual-card-action">
                {selectedRitual.id === ritual.id ? 'Your pause' : 'Choose this pause'}
                <span aria-hidden="true">{selectedRitual.id === ritual.id ? '✳' : '↗'}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="pause-panel" aria-live="polite">
          <div className="pause-panel-label"><span className="pause-star">✳</span><span>A MOMENT, JUST FOR YOU</span></div>
          <div className="pause-panel-copy">
            <p className="pause-kicker">{selectedRitual.duration} · {selectedRitual.title.toUpperCase()}</p>
            <p className="pause-detail">{pauseComplete ? 'There. A little more room to breathe. Take that feeling with you.' : selectedRitual.detail}</p>
          </div>
          <button
            className={`pause-done${pauseComplete ? ' is-complete' : ''}`}
            type="button"
            onClick={() => setPauseComplete((complete) => !complete)}
          >
            {pauseComplete ? 'A moment well spent' : 'I’ve taken my minute'}
            <span aria-hidden="true">{pauseComplete ? '✓' : '→'}</span>
          </button>
        </div>
      </section>

      <section className="field-note" id="field-note">
        <div className="field-note-ornament" aria-hidden="true"><span>✳</span><i /></div>
        <p className="field-note-label">A NOTE TO KEEP</p>
        <blockquote>“You don’t have to make the afternoon count.<br />Let it count <em>you.</em>”</blockquote>
        <p className="field-note-signoff">A LITTLE WISDOM FOR THE WALK HOME</p>
        <span className="field-note-number">03 <i>—</i> 07</span>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark" aria-hidden="true">✳</span> golden hour</a>
        <span>MADE FOR SLOWER DAYS, WHEREVER YOU ARE.</span>
        <a className="back-to-top" href="#home">BACK TO THE BEGINNING <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  )
}

export default App
