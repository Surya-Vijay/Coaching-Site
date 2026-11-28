import PageLayout from '../components/PageLayout.jsx';
import Form from '../components/Form.jsx';
import { FORMS } from '../data/content.js';

const JOBS = [
  ['Mathematics Faculty (Grades 9-12)', '3+ years'], ['Physics Faculty (JEE Foundation)', '4+ years'],
  ['Biology Faculty (NEET Foundation)', '3+ years'], ['Academic Counsellor', '2+ years'],
];

export default function Career() {
  return (
    <PageLayout title="Career" subtitle="Teach, mentor and grow with Northfield Academy.">
      <h2>Open Positions</h2>
      <div className="table-scroll" role="region" aria-label="Open positions table" tabIndex={0}>
        <table className="table">
          <thead><tr><th>Role</th><th>Experience</th><th>Location</th></tr></thead>
          <tbody>{JOBS.map(([role, exp]) => <tr key={role}><td>{role}</td><td>{exp}</td><td>Main Campus</td></tr>)}</tbody>
        </table>
      </div>
      <h2>Apply</h2>
      <Form def={FORMS.career} />
    </PageLayout>
  );
}
