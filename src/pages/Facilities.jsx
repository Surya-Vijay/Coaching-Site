import PageLayout from '../components/PageLayout.jsx';

const ACADEMICS = [
  ['fa-book-open-reader', 'Smart Classrooms', 'Interactive boards, projectors and recorded sessions in every room.'],
  ['fa-flask-vial', 'Science Labs', 'Separate physics, chemistry and biology labs with weekly practicals.'],
  ['fa-book', 'Library', 'Over 8,000 titles, reference books, journals and digital resources.'],
  ['fa-desktop', 'Computer Lab', 'Modern systems for coding classes and online test practice.'],
  ['fa-comments', 'Doubt Desk', 'Subject experts available six days a week to solve queries one-on-one.'],
  ['fa-robot', 'Robotics Lab', 'Kits and mentors for weekend robotics and electronics workshops.'],
];

export default function Facilities() {
  return (
    <PageLayout title="Facilities" subtitle="A campus designed for focused learning.">
      <h2>Academics</h2>
      <div className="grid3">
        {ACADEMICS.map(([icon, title, text]) => (
          <div className="box" key={title}><h3><i className={`fa-solid ${icon}`} /> {title}</h3><p>{text}</p></div>
        ))}
      </div>

      <h2>Sports &amp; Activities</h2>
      <p>Football, cricket, basketball, volleyball, badminton, table tennis, swimming, archery, yoga, karate, fencing and horse riding clubs keep students active and balanced.</p>

      <h2>Infrastructure</h2>
      <ul>
        <li>Air-conditioned auditorium and seminar hall</li>
        <li>24x7 CCTV and secure entry</li>
        <li>RO drinking water on every floor</li>
        <li>Medical room with a visiting doctor</li>
        <li>Safe transport covering all major city routes</li>
      </ul>
    </PageLayout>
  );
}
