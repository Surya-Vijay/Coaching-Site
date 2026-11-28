import PageLayout from '../components/PageLayout.jsx';
import Form from '../components/Form.jsx';
import MapEmbed from '../components/MapEmbed.jsx';
import { FORMS, SITE } from '../data/content.js';

export default function Contact() {
  return (
    <PageLayout title="Contact Us" subtitle="We would love to hear from you.">
      <div className="cols2">
        <div>
          <h2>Get in touch</h2>
          <p><strong>Address:</strong> {SITE.address}</p>
          <p><strong>Phone:</strong> {SITE.phones.join(', ')}</p>
          <p><strong>Email:</strong> {SITE.email}</p>
          <p><strong>Hours:</strong> Mon-Sat, 8:00 am to 7:00 pm</p>
        </div>
        <Form def={FORMS.contact} />
      </div>
      {SITE.mapQuery && <div className="map page-map"><MapEmbed /></div>}
    </PageLayout>
  );
}


