import PageLayout from '../components/PageLayout.jsx';
import { asset } from '../utils/asset.js';
import { SITE } from '../data/content.js';

const PHOTOS = ['Scholarship Test', 'Topper Felicitation', 'Science Expo', 'Parent-Teacher Meet', 'Annual Day', 'Sports Meet'];

export default function Gallery() {
  return (
    <PageLayout title="Gallery" subtitle="Moments from classrooms, events and celebrations.">
      <div className="gal">
        {PHOTOS.map((caption, i) => (
          <figure key={caption}>
            <img src={asset(`images/gallery-${i + 1}.svg`)} alt="" loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      {SITE.sampleContent && <p style={{ marginTop: 24 }}>Illustrations shown are placeholders: replace the files in <em>public/images</em> with your own photographs.</p>}
    </PageLayout>
  );
}


