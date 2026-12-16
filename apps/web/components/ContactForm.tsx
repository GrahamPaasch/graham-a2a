'use client';

// Client Component because of the onSubmit handler: Server Components cannot
// pass event handlers to DOM elements, and that failed the production build.
export default function ContactForm() {
  return (
    <form action="#" method="post" onSubmit={(e) => e.preventDefault()} aria-describedby="contact-help">
      <label>
        Your email
        <input type="email" name="email" required aria-required="true" />
      </label>
      {/* Honeypot field for bots */}
      <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
        <label>Do not fill
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={5} required aria-required="true" />
      </label>
      <button className="button" type="submit">Send</button>
    </form>
  );
}
