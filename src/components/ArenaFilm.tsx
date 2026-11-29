import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { Reveal } from './primitives';

const VIDEO_ID = 'elUyN6iXPDk';
const WATCH = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
// youtube-nocookie: no tracking cookies until the visitor actually plays the film
const EMBED = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

export default function ArenaFilm() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="arena-film" className="ag-section ag-section--deep" aria-labelledby="film-title">
      <Reveal>
        <div className="ag-film" data-playing={playing}>
          {playing ? (
            <iframe
              src={EMBED}
              title="Bermuda Remastered, official Free Fire story film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <>
              <img src="/art/bg-film.webp" alt="" width="1600" height="978" loading="lazy" />
              <button type="button" className="ag-film-hit" onClick={() => setPlaying(true)} aria-label="Play Bermuda Remastered, the official Free Fire story film">
                <span className="ag-film-play" aria-hidden="true"><Play size={34} fill="currentColor" /></span>
              </button>
              <div className="ag-film-copy">
                <span className="ag-eyebrow">Official Free Fire film</span>
                <h2 id="film-title" className="ag-h2" style={{ marginTop: 18 }}>Inside <em>Bermuda</em></h2>
                <p>Bermuda Remastered · Garena Free Fire Global · Tap to play</p>
              </div>
            </>
          )}
        </div>
        <div className="ag-film-foot">
          {playing ? <h2 id="film-title" className="ag-film-title-small">Inside <em>Bermuda</em></h2> : <span />}
          <a className="ag-link" href={WATCH} target="_blank" rel="noopener noreferrer">Watch on YouTube <ArrowUpRight size={17} /></a>
        </div>
      </Reveal>
    </section>
  );
}
