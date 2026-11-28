import PageLayout from '../components/PageLayout.jsx';
import { asset } from '../utils/asset.js';

const FACULTY = [
  ['Mathematics', 14, '13 years'], ['Physics', 12, '12 years'], ['Chemistry', 11, '12 years'],
  ['Biology', 9, '10 years'], ['English & Social Science', 10, '11 years'],
];

export default function About() {
  return (
    <PageLayout title="About Us" subtitle="Fifteen years of turning effort into results.">
      <h2>Who we are</h2>
      <p>Northfield Academy was founded in 2008 by a small group of teachers who believed that every student can excel when concepts are taught clearly and practised regularly. Today we coach more than 2,400 students from Grade 6 to Grade 12 across board exams, Olympiads and JEE / NEET foundation programs.</p>
      <p>Our approach is simple: small batches, concept-first teaching, weekly tests with detailed analysis, and a mentor for every student.</p>
      <div className="grid3">
        <div className="box"><h3>Our Mission</h3><p>To make high-quality coaching accessible and to help every learner reach their full academic potential with confidence.</p></div>
        <div className="box"><h3>Our Vision</h3><p>To be the most trusted learning partner for students and parents, known for integrity, innovation and results.</p></div>
        <div className="box"><h3>Our Values</h3><p>Curiosity, discipline, honesty and care. We measure success by growth, not just by marks.</p></div>
      </div>

      <h2 id="director">Director's Message</h2>
      <div className="person-card">
        <img src={asset('images/gallery-2.svg')} alt="Director" />
        <div>
          <p>"When we started Northfield, we had two rooms and thirty students. What has not changed is our belief that great teaching is personal. Every child learns differently, and our job is to find the way that works for them."</p>
          <p><strong>Dr. Alan Whitmore</strong><br />Director, Northfield Academy</p>
        </div>
      </div>

      <h2 id="faculty">Our Faculty</h2>
      <p>Our teachers hold advanced degrees from leading universities and bring an average of 12 years of classroom experience. Every faculty member completes our internal teaching-excellence program and is reviewed through student feedback each term.</p>
      <div className="table-scroll" role="region" aria-label="Faculty information table" tabIndex={0}>
        <table className="table">
          <thead><tr><th>Subject</th><th>Faculty strength</th><th>Average experience</th></tr></thead>
          <tbody>{FACULTY.map(([s, n, y]) => <tr key={s}><td>{s}</td><td>{n}</td><td>{y}</td></tr>)}</tbody>
        </table>
      </div>

      <h2 id="accreditation">Accreditation</h2>
      <p>Northfield Academy is a registered educational institution and follows an independent quality framework that includes annual academic audits, child-safety policies and transparent fee disclosure. Our curriculum is aligned with national board syllabi and international Olympiad standards.</p>
    </PageLayout>
  );
}

