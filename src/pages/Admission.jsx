import PageLayout from '../components/PageLayout.jsx';
import Form from '../components/Form.jsx';
import { FORMS, SITE } from '../data/content.js';

const FEES = [
  ['Foundation (Grades 6-8)', '10 months', '$680'],
  ['Board Excellence (Grades 9-10)', '10 months', '$890'],
  ['Senior Secondary (Grades 11-12)', '10 months', '$1,150'],
  ['Ascend (2-year intensive)', '24 months', '$2,300'],
];

export default function Admission() {
  return (
    <PageLayout title="Admission" subtitle="Rolling admissions: you can apply any day of the year.">
      <h2 id="why">Why Northfield?</h2>
      <ul>
        <li>Small batches of at most 25 students for personal attention</li>
        <li>Weekly tests with analytics shared with parents</li>
        <li>Free doubt-clearing desk open six days a week</li>
        <li>Scholarships of up to 100% through our annual test</li>
        <li>Recorded lectures and online practice for revision at home</li>
      </ul>

      <h2 id="procedure">Admission Procedure</h2>
      <div className="grid3">
        <div className="box"><h3>1. Enquire</h3><p>Fill the enquiry form below or visit the campus. A counsellor will call you within one working day.</p></div>
        <div className="box"><h3>2. Assess</h3><p>The student takes a short diagnostic test so we can place them in the right batch.</p></div>
        <div className="box"><h3>3. Enrol</h3><p>Submit documents, pay the first instalment and receive your timetable and study material.</p></div>
      </div>

      <h2 id="fees">Fee Structure</h2>
      <table className="table">
        <thead><tr><th>Program</th><th>Duration</th><th>Annual fee</th></tr></thead>
        <tbody>{FEES.map(([p, d, f]) => <tr key={p}><td>{p}</td><td>{d}</td><td>{f}</td></tr>)}</tbody>
      </table>
      <p>Fees can be paid in three instalments. Siblings receive a 10% discount.{SITE.sampleContent && ' Fees shown are sample figures for this demo site.'}</p>

      <h2 id="materials">Study Material</h2>
      <p>Every student receives printed concept notes, a chapter-wise question bank, and access to our online practice portal with more than 20,000 questions and full-length mock tests.</p>

      <h2 id="enquiry">Admission Enquiry</h2>
      <Form def={FORMS.enquiry} />
    </PageLayout>
  );
}

