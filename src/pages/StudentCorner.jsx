import PageLayout from '../components/PageLayout.jsx';

export default function StudentCorner() {
  return (
    <PageLayout title="Student Corner" subtitle="Life at Northfield beyond the classroom.">
      <h2>Academic Life</h2>
      <p>A typical week at Northfield includes four concept classes per subject, one problem-solving workshop, a weekend test and a mentor check-in. Students also use the library and quiet study hall every day after classes.</p>

      <h2 id="cocurricular">Co-Curricular Activities</h2>
      <div className="grid3">
        <div className="box"><h3>Clubs</h3><p>Science, maths, debate, coding and robotics clubs meet every week.</p></div>
        <div className="box"><h3>Competitions</h3><p>Inter-batch quizzes, Olympiad prep camps and an annual science expo.</p></div>
        <div className="box"><h3>Wellness</h3><p>Yoga, sports hours and counselling support to manage exam stress.</p></div>
      </div>
    </PageLayout>
  );
}

