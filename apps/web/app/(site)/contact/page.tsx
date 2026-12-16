import ContactForm from '../../../components/ContactForm';

export const metadata = { title: 'Contact' };
export default function Contact() {
  return (
    <main className="container">
      <h1>Contact</h1>
      <p>
        Book time: <a href="https://cal.com/graham" target="_blank" rel="noreferrer">cal.com/graham</a>
      </p>
      <ContactForm />
      <p id="contact-help">Spam protection is enabled. For project invites, include your repo or brief.</p>
    </main>
  );
}
