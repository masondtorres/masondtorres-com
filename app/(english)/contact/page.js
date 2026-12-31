export const metadata = {
  title: "Contact",
  description: "Contact Mason Torres for public and business inquiries.",
  alternates: { canonical: "https://masondtorres.com/contact" },
  openGraph: {
    title: "Contact Mason Torres",
    description: "Contact Mason Torres for public and business inquiries.",
    url: "https://masondtorres.com/contact"
  }
};

export default function ContactPage() {
  return (
    <section className="shell section prose-page">
      <p className="eyebrow">Contact</p>
      <h1>Contact Mason Torres</h1>
      <p className="lead compact">
        For public and business inquiries, email <a href="mailto:masondtorres@duck.com">masondtorres@duck.com</a>.
      </p>
      <div className="actions">
        <a className="button button-primary" href="https://docs.google.com/forms/d/e/1FAIpQLSdpsxAu5RCDmZQUoa7jmFtAvUZwTCl08F8sw0qfe4W8-b3CWA/viewform">Send a business or public inquiry</a>
      </div>
      <p>The form opens Google Forms and saves the information you choose to submit privately for review and reply. Do not include payment details, contracts, confidential business records, passwords, private personal records or identity numbers. It is not an investment application, financial or legal service.</p>
    </section>
  );
}
