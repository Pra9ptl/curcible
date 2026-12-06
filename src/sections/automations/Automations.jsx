import { SectionHead } from '../../components/ui/SectionHead';
import { Reveal } from '../../components/ui/Reveal';
import { JOBS, STEPS } from '../../content/jobs';
import './Automations.css';
import { jobImage, mascotImage } from '../../assets';

/** "What runs on the back": the five jobs, then the three steps to start. */
export function Automations() {
  return (
    <section className="behind band" id="behind" aria-labelledby="h-behind">
      <div className="wrap">
        <SectionHead id="h-behind" title="What runs on the back">
          Five jobs we set up behind your page. Each one is written for your business and tried with you first.
        </SectionHead>
        <ul className="rack">
          {JOBS.map((job, i) => (
            <Reveal as="li" index={i} key={job.title}>
              <img src={jobImage(job.image)} alt="" width="512" height="512" loading="lazy" />
              <h3>{job.title}</h3>
              <p>{job.text}</p>
            </Reveal>
          ))}
        </ul>
        <div className="how" id="how">
          <Reveal as="img" className="me" src={mascotImage('front')} alt="" width="489" height="940" loading="lazy" />
          <Reveal as="h3">Three steps, start to switch</Reveal>
          <ol className="steps">
            {STEPS.map((step, i) => (
              <Reveal as="li" index={i} key={step.title}><h4>{step.title}</h4><p>{step.text}</p></Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
