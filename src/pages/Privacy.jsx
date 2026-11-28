import PageLayout from '../components/PageLayout.jsx';
import { SITE } from '../data/content.js';

// General-purpose policy text. Have it checked against your local rules before going live.
export default function Privacy() {
  return (
    <PageLayout title="Privacy Policy" subtitle="How we handle the information you send us.">
      <h2>What we collect</h2>
      <p>When you use the enquiry, contact or career forms on this website we collect the details you type in: for example a student's name, a parent's name, a phone number, an email address and your message.</p>

      <h2>How we use it</h2>
      <p>We use these details only to reply to your enquiry, to contact you about admissions or a job application, and to improve our service. We do not sell your details and we do not share them with advertisers.</p>

      <h2>Who can see it</h2>
      <p>Your message is received by the team at {SITE.name} that handles enquiries. We may use a trusted messaging service to deliver it to them. Only people who need it to answer you can see it.</p>

      <h2>How long we keep it</h2>
      <p>We keep enquiries for as long as needed to answer you and for our admission records. You can ask us at any time to correct or delete your details.</p>

      <h2>Children</h2>
      <p>Admission forms are meant to be filled in by a parent or guardian. If a student fills one in, we may ask a parent to confirm.</p>

      <h2>Contact us</h2>
      <p>For any question about your information, write to <a href={`mailto:${SITE.email}`} style={{ color: '#0a63b1' }}>{SITE.email}</a>.</p>
    </PageLayout>
  );
}
