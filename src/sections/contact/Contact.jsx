import { Reveal } from '../../components/ui/Reveal';
import { InstagramIcon, MailIcon, PhoneIcon } from '../../components/ui/Icon';
import { CONTACT } from '../../content/site';
import { BookingCard } from './booking/BookingCard';
import './Contact.css';
import { mascotImage } from '../../assets';

const LINES = [
  { label: 'Email', Icon: MailIcon, href: `mailto:${CONTACT.email}`, text: CONTACT.email },
  { label: 'Phone', Icon: PhoneIcon, href: CONTACT.phoneHref, text: CONTACT.phone },
  { label: 'Instagram', Icon: InstagramIcon, href: CONTACT.instagramHref, text: CONTACT.instagram },
];

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="h-contact">
      <Reveal className="hi">
        <h2 id="h-contact">Talk to the person who builds it.</h2>
        <p className="solo">Curcible is a one-person studio. The first call is with the person who will do the work, so nothing gets lost on the way.</p>
        <img className="wave" src={mascotImage('wave')} alt="Pranav, who runs Curcible, drawn as a figure in a Curcible hoodie, waving" width="549" height="940" loading="lazy" />
      </Reveal>
      <ul>
        {LINES.map(({ label, Icon, href, text }, i) => (
          <Reveal as="li" index={i} key={label}><span><Icon />{label}</span><a href={href}>{text}</a></Reveal>
        ))}
      </ul>
      <BookingCard />
    </section>
  );
}
