import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronRight, Instagram, Menu, Send, X } from 'lucide-react';

const stories = [
  {
    tag: 'Field guide / 06 min',
    title: 'The art of the perfectly timed hallway sprint',
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1200&q=85',
    feature: true,
  },
  {
    tag: 'Object study',
    title: 'In praise of the sun puddle',
    image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=900&q=85',
  },
  {
    tag: 'Small pleasures',
    title: 'Why every box is a room',
    image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=900&q=85',
  },
];

const fieldNotes = [
  ['01', 'The midnight kitchen committee', 'A very unofficial survey of after-hours appetites'],
  ['02', 'How to arrange a windowsill', 'Light, height, and the politics of a good view'],
  ['03', 'The quiet luxury of a clean blanket', 'An ode to the reset button'],
  ['04', 'Portraits of people who live with cats', 'Six households, six different rulebooks'],
];

const quizOptions = [
  { label: 'A warm patch of floor', type: 'dreamer' },
  { label: 'The highest available shelf', type: 'architect' },
  { label: 'Wherever the action is', type: 'socialite' },
  { label: 'A hidden nook with one entrance', type: 'mystic' },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${delay} ${className}`}>{children}</div>;
}

function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-mark" aria-hidden="true">w</span>
      <span className="wordmark-text">whisker <em>&amp; wonder</em></span>
    </span>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <div className="top-strip" data-testid="text-issue-banner">A little magazine for big cat feelings <span>•</span> Issue no. 04 is purring now</div>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a className="wordmark" href="#top" onClick={close} data-testid="link-home">
            <Wordmark />
          </a>
          <div className="nav-links">
            <a className="nav-link" href="#stories" data-testid="link-stories">Stories</a>
            <a className="nav-link" href="#field-notes" data-testid="link-field-notes">Field notes</a>
            <a className="nav-link" href="#quiz" data-testid="link-quiz">Cat type</a>
            <a className="nav-link" href="#about" data-testid="link-about">About</a>
          </div>
          <a className="nav-cta" href="#dispatch" data-testid="link-subscribe">Get the dispatch <ArrowRight size={14} /></a>
          <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} data-testid="button-menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        {open && (
          <div className="mobile-panel">
            <a href="#stories" onClick={close} data-testid="mobile-link-stories">Stories</a>
            <a href="#field-notes" onClick={close} data-testid="mobile-link-field-notes">Field notes</a>
            <a href="#quiz" onClick={close} data-testid="mobile-link-quiz">Cat type</a>
            <a href="#about" onClick={close} data-testid="mobile-link-about">About</a>
            <a className="nav-cta" href="#dispatch" onClick={close} data-testid="mobile-link-subscribe">Get the dispatch <ArrowRight size={14} /></a>
          </div>
        )}
      </header>
    </>
  );
}

function StoryCard({ story, index }: { story: typeof stories[number]; index: number }) {
  return (
    <a className={`story-card ${story.feature ? 'feature' : ''}`} href="#field-notes" data-testid={`card-story-${index}`}>
      <img className="story-img" src={story.image} alt={story.title} />
      <span className="story-arrow"><ArrowUpRight /></span>
      <div className="story-content">
        <div className="story-tag">{story.tag}</div>
        <h3>{story.title}</h3>
        <div className="story-meta"><span /> words by Mina Bell <span /> 4 min read</div>
      </div>
    </a>
  );
}

function ArrowUpRight() {
  return <ArrowRight size={16} aria-hidden="true" style={{ transform: 'rotate(-45deg)' }} />;
}

function Quiz() {
  const [choice, setChoice] = useState<string | null>(null);
  const results: Record<string, { title: string; copy: string }> = {
    dreamer: { title: 'The soft-focus dreamer', copy: 'You believe the best plans involve a window, a blanket, and absolutely no urgency. Your cat agrees.' },
    architect: { title: 'The tiny architect', copy: 'You see a room as a series of excellent surfaces. Height is a virtue. Corners are destiny.' },
    socialite: { title: 'The household socialite', copy: 'You have never met a closed door you did not want opened. Your ideal evening includes an audience.' },
    mystic: { title: 'The velvet mystic', copy: 'You notice the things other people miss: a creak, a shadow, the exact hour dinner becomes inevitable.' },
  };
  return (
    <div className="quiz-card" data-testid="card-cat-quiz">
      {!choice ? (
        <>
          <div className="quiz-step"><span>One small question</span><span>01 / 01</span></div>
          <h3 className="quiz-question">Where would you be, if you could be anywhere right now?</h3>
          <div className="quiz-options">
            {quizOptions.map((option) => (
              <button className="quiz-option" key={option.type} onClick={() => setChoice(option.type)} data-testid={`button-quiz-${option.type}`}>
                {option.label}<ChevronRight size={16} />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="quiz-result" aria-live="polite">
          <div className="quiz-step"><span>Your result</span><span>Filed under: you</span></div>
          <h3>{results[choice].title}</h3>
          <p>{results[choice].copy}</p>
          <button className="quiz-reset" onClick={() => setChoice(null)} data-testid="button-quiz-reset">Try another answer</button>
        </div>
      )}
    </div>
  );
}

function App() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <div className="site-shell" id="top">
      <Nav />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div>
              <div className="eyebrow entrance"><span className="eyebrow-line" /> The independent cat magazine</div>
              <h1 id="hero-title" className="entrance entrance-2">Life is better with a little <span className="italic">mystery.</span></h1>
              <p className="hero-copy entrance entrance-3">Whisker &amp; Wonder is a lovingly nosy field journal for people who notice the small stuff: the 4am sprint, the sunbeam, the excellent little face.</p>
              <div className="hero-actions entrance entrance-3">
                <a className="button-solid" href="#stories" data-testid="button-explore-stories">Explore the issue <ArrowDown size={15} /></a>
                <a className="text-button" href="#about" data-testid="link-our-story">Our story <ArrowRight size={15} /></a>
              </div>
              <div className="hero-index entrance entrance-3"><span>VOL. 04</span><span className="hero-index-rule" /><span>EST. SOMEWHERE SUNNY</span></div>
            </div>
            <div className="hero-art entrance entrance-2">
              <div className="hero-photo-frame">
                <img className="hero-photo" src="https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1400&q=88" alt="A relaxed cat sitting in a patch of warm light" />
                <div className="art-caption"><strong>Cover story</strong>Notes from a very serious nap</div>
              </div>
              <div className="art-sticker">For curious<br />humans only</div>
              <div className="scribble scribble-one" />
              <div className="scribble scribble-two" />
            </div>
          </div>
        </section>

        <div className="marquee" aria-label="Whisker and Wonder topics">
          <div className="marquee-track">
            {[0, 1].map((set) => (
              <div className="marquee-item" key={set}><span>Cat culture</span><span className="marquee-dot" /><span>Domestic mysteries</span><span className="marquee-dot" /><span>Good naps</span><span className="marquee-dot" /><span>Small wonders</span><span className="marquee-dot" /></div>
            ))}
          </div>
        </div>

        <section className="section issue-section" id="stories" aria-labelledby="stories-title">
          <Reveal className="section-rule">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> From the current issue</div><h2 id="stories-title">Read something<br />strangely lovely.</h2></div>
              <p>No breaking news. Just considered thoughts on the creatures who make the rules.</p>
            </div>
          </Reveal>
          <div className="issue-grid">
            {stories.map((story, index) => <Reveal key={story.title} delay={`delay-${index + 1}`}><StoryCard story={story} index={index} /></Reveal>)}
          </div>
        </section>

        <section className="big-feature section" id="about" aria-labelledby="feature-title">
          <div className="feature-layout">
            <Reveal className="feature-visual">
              <div className="feature-label">The long read</div>
              <img src="https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=1100&q=88" alt="Cat looking thoughtfully through a window" />
            </Reveal>
            <Reveal className="feature-copy" delay="delay-2">
              <div className="eyebrow"><span className="eyebrow-line" /> A note from the editors</div>
              <h2 id="feature-title">On being a person’s <em>favorite person.</em></h2>
              <p>There are many ways to love a cat. You can fill a bowl, clear a lap, leave the bathroom door ajar. But the deepest form is learning their weather: when the tail says perhaps, when the blink means home, when the silence is the whole conversation.</p>
              <div className="byline"><span className="byline-mark">MB</span><span>Words by Mina Bell<br /><strong>Editor, Whisker &amp; Wonder</strong></span></div>
              <a className="text-button" href="#field-notes" data-testid="link-read-long-read">Read the long read <ArrowRight size={15} /></a>
            </Reveal>
          </div>
        </section>

        <section className="section field-section" id="field-notes" aria-labelledby="field-title">
          <div className="field-layout">
            <Reveal className="field-intro">
              <div className="eyebrow"><span className="eyebrow-line" /> Dispatches</div>
              <h2 id="field-title">Filed from<br />the windowsill.</h2>
              <p>Loose observations, useful theories, and other evidence gathered from homes with at least one cat in residence.</p>
            </Reveal>
            <Reveal className="field-list" delay="delay-2">
              {fieldNotes.map(([number, title, description]) => (
                <a className="field-row" href="#dispatch" key={number} data-testid={`link-field-note-${number}`}>
                  <span className="field-number">{number}</span>
                  <span><h3>{title}</h3><p>{description}</p></span>
                  <ChevronRight size={19} />
                </a>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="quiz-section" id="quiz" aria-labelledby="quiz-title">
          <div className="quiz-layout">
            <Reveal className="quiz-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> The highly unscientific quiz</div>
              <h2 id="quiz-title">What kind of cat energy do you carry?</h2>
              <p>There are no wrong answers. There are only different ways of taking up the good chair.</p>
            </Reveal>
            <Reveal delay="delay-2"><Quiz /></Reveal>
          </div>
        </section>

        <section className="section newsletter" id="dispatch" aria-labelledby="dispatch-title">
          <Reveal className="newsletter-box">
            <h2 id="dispatch-title">A good note<br />to come home to.</h2>
            <div>
              {!subscribed ? (
                <>
                  <p>Once a month, we send one beautiful story, one curious link, and a reminder to look out the window.</p>
                  <form className="subscribe-form" onSubmit={handleSubscribe}>
                    <label className="sr-only" htmlFor="email">Your email address</label>
                    <input id="email" type="email" required placeholder="your best email" value={email} onChange={(event) => setEmail(event.target.value)} data-testid="input-email" />
                    <button type="submit" aria-label="Subscribe to the dispatch" data-testid="button-subscribe"><Send size={16} /></button>
                  </form>
                </>
              ) : (
                <p className="subscribe-success" aria-live="polite" data-testid="status-subscribed"><Check size={18} /> You’re on the list. Watch the windowsill.</p>
              )}
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-top" id="footer">
          <div className="footer-brand">
            <a className="wordmark" href="#top" data-testid="link-footer-home"><Wordmark /></a>
            <p>Made with care for the curious, the cozy, and the gloriously strange.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col"><strong>Explore</strong><a href="#stories" data-testid="footer-link-stories">Stories</a><a href="#field-notes" data-testid="footer-link-field-notes">Field notes</a><a href="#quiz" data-testid="footer-link-quiz">Cat type</a></div>
            <div className="footer-col"><strong>Elsewhere</strong><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" data-testid="footer-link-instagram"><Instagram size={14} /> Instagram</a><a href="#dispatch" data-testid="footer-link-contact">Say hello</a><a href="#dispatch" data-testid="footer-link-dispatch">The dispatch</a></div>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2024 Whisker &amp; Wonder</span><span>Printed on the internet, with love.</span></div>
      </footer>
    </div>
  );
}

export default App;