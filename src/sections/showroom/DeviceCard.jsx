import { useEffect, useRef } from 'react';
import { Reveal } from '../../components/ui/Reveal';
import { FlipIcon } from '../../components/ui/Icon';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
import { conceptImage, conceptVideo } from '../../assets';

const AV1 = 'video/webm; codecs="av01.0.05M.08"';

/** A browser-window card that flips to show what runs behind the page. The recording plays only while on screen and showing its front. */
export function DeviceCard({ stageRef, concept, turned, onTurn, playing }) {
  const video = useRef(null);
  const { id, name, jobs, palette: p } = concept;

  useEffect(() => {
    const v = video.current;
    if (playing && !prefersReducedMotion()) v.play().catch(() => {}); else v.pause();
  }, [playing, id]);

  // AV1 WebM first; H.264 MP4 if the browser lacks AV1 or fails to decode it.
  const fallToMp4 = () => {
    const v = video.current;
    v.src = conceptVideo(id, 'mp4');
    if (playing) v.play().catch(() => {});
  };

  const tint = { '--bk': p.bk, '--bk-ink': p.bkInk, '--t1': p.t1, '--t1i': p.t1i, '--t2': p.t2, '--t2i': p.t2i, '--lamp': p.lamp };
  return (
    <Reveal className={`stage${turned ? ' turned' : ''}`} style={tint} ref={stageRef}>
      <div className="card">
        <figure className="front">
          <div className="chrome" aria-hidden="true"><i /><i /><i /><span>{id}.example</span></div>
          <video key={id} ref={video} muted loop playsInline preload="none" poster={conceptImage(id)} width="1200" height="750" aria-label={`${name} page, scrolling from the top to the footer`}>
            <source src={conceptVideo(id, 'webm')} type={AV1} onError={fallToMp4} />
            <source src={conceptVideo(id, 'mp4')} type="video/mp4" />
          </video>
        </figure>
        <div className="backside" aria-hidden="true">
          <p className="bk-t">Behind <span>{name}</span></p>
          <ol>{jobs.map((j) => <li key={j}>{j}</li>)}</ol>
          <p className="bk-n">Nothing sends until the owner switches it on.</p>
        </div>
      </div>
      <button type="button" className="flip" aria-pressed={turned} aria-label={turned ? 'Show the front of the page' : 'Turn it round to see what runs behind it'} onClick={onTurn}><FlipIcon /></button>
    </Reveal>
  );
}
