// All site text and lists live here, so editing content never means touching components.
import { asset } from '../utils/asset.js';

export const SITE = {
  name: 'Northfield Academy',
  tagline: 'Expert Coaching for Grades 6-12, Est. 2008',
  address: '350 5th Avenue, New York, NY 10118, USA', // sample address: replace with the real one
  phones: ['+1 (555) 010-0199', '+1 (555) 010-0142'],
  email: 'hello@northfieldacademy.example',
  website: 'www.northfieldacademy.example',
  // Fill these in with real links. An icon / button is only shown when its link is filled in.
  social: { facebook: 'https://www.facebook.com/', youtube: 'https://www.youtube.com/', instagram: 'https://www.instagram.com/', twitter: 'https://twitter.com/' }, // sample links: replace with the real pages
  mapUrl: '', // optional: an "Open in Maps" link, used only when mapQuery below is empty
  // The Google Map shows whatever address is written here (leave empty to hide the map). Sample: a landmark in New York.
  mapQuery: 'Empire State Building, 350 5th Ave, New York, NY 10118',
  // true = pages show small "sample content" notes. Set to false once real content is in place.
  sampleContent: true,
};

// Short text Google shows under the page title (one per page, keep under ~155 characters).
export const PAGES = {
  Home: 'Northfield Academy offers expert coaching for Grades 6-12: board exams, Olympiads and foundation programs for JEE and NEET.',
  'About Us': "Learn about Northfield Academy: our story, mission, director's message, faculty and accreditation.",
  Admission: 'Admissions are open all year at Northfield Academy. See the procedure, fee structure and send an enquiry.',
  'Student Corner': 'Academic life and co-curricular activities at Northfield Academy: clubs, competitions and wellness support.',
  Facilities: 'Smart classrooms, science labs, library, sports and a safe campus: see the facilities at Northfield Academy.',
  Gallery: 'Photos from classrooms, events and celebrations at Northfield Academy.',
  Career: 'Teaching and counselling jobs at Northfield Academy. See open positions and apply online.',
  'Contact Us': 'Contact Northfield Academy: address, phone numbers, email and a message form.',
  'Privacy Policy': 'How Northfield Academy collects, uses and protects the information you send through this website.',
  'Page not found': 'This page could not be found.',
};

export const NAV = [
  { label: 'About', to: '/about', sub: [
    { label: 'About Us', to: '/about' }, { label: "Director's Message", to: '/about#director' },
    { label: 'Our Faculty', to: '/about#faculty' }, { label: 'Accreditation', to: '/about#accreditation' } ] },
  { label: 'Admission', to: '/admission', sub: [
    { label: 'Why Northfield', to: '/admission#why' }, { label: 'Procedure', to: '/admission#procedure' },
    { label: 'Fee Structure', to: '/admission#fees' }, { label: 'Study Material', to: '/admission#materials' } ] },
  { label: 'Student Corner', to: '/student-corner', sub: [
    { label: 'Academic Life', to: '/student-corner' }, { label: 'Co-Curricular', to: '/student-corner#cocurricular' },
    ] },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Career', to: '/career' },
  { label: 'Contact Us', to: '/contact' },
];

export const SLIDES = [
  { image: asset('images/hero-1.svg'), big: 'AWARDS', small: 'Remarkable award-winning track record' },
  { image: asset('images/hero-2.svg'), big: 'TOPPERS', small: 'Consistent top ranks in board & Olympiad exams' },
  { image: asset('images/hero-3.svg'), big: 'SCIENCE', small: 'Hands-on labs and concept-first teaching' },
];

export const ALL_ROUND = [
  { icon: 'fa-laptop-code', title: 'Digital Learning', to: '/facilities', text: 'Every classroom is equipped with interactive boards, recorded lectures and an online practice portal that students can access any time.' },
  { icon: 'fa-person-running', title: 'Co-Curricular Development', to: '/student-corner#cocurricular', text: 'We organise debates, quizzes, science clubs, art and music sessions so every student grows beyond the textbook.' },
  { icon: 'fa-compass', title: 'Career Counselling', to: '/student-corner', text: 'Certified counsellors guide students and parents on streams, entrance exams and colleges, backed by aptitude tests.' },
  { icon: 'fa-dumbbell', title: 'Physical Education', to: '/facilities', text: 'Daily sports and yoga breaks keep students fit, focused and energetic during long study schedules.' },
  { icon: 'fa-flask', title: 'Science Excellence', to: '/facilities', text: 'Physics, Chemistry and Biology are taught with live experiments in fully equipped laboratories.' },
  { icon: 'fa-robot', title: 'Robotics & Coding', to: '/facilities', text: 'Weekend workshops on robotics, electronics and coding build logic and problem-solving skills early.' },
  { icon: 'fa-square-root-variable', title: 'Mathematics Lab', to: '/facilities', text: 'Concept-first maths with puzzles, models and Olympiad-style problem sets that make numbers fun.' },
  { icon: 'fa-heart', title: 'Values & Mentoring', to: '/about', text: 'Each batch has a dedicated mentor who tracks progress, builds discipline and supports students emotionally.' },
];

export const NEWS = [
  { image: asset('images/news-1.svg'), alt: 'Scholarship test in progress', title: 'Scholarship Test Day', text: 'Over 600 students sat the annual Northfield Scholarship Test, competing for fee waivers of up to 100 percent.' },
  { image: asset('images/news-2.svg'), alt: 'Topper felicitation', title: 'Topper Felicitation', text: 'Our board-exam toppers were honoured at a special assembly attended by parents, teachers and alumni.' },
  { image: asset('images/news-3.svg'), alt: 'Science expo', title: 'Annual Science Expo', text: 'Students showcased working models in physics, chemistry and biology, judged by guest scientists.' },
  { image: asset('images/news-4.svg'), alt: 'Parent teacher meeting', title: 'Parent-Teacher Meet', text: 'Parents reviewed test analytics with mentors and set clear targets for the coming term.' },
];

export const BLOGS = [
  { image: asset('images/blog-1.svg'), title: 'Beat exam stress: simple habits that work', text: 'Exam season brings pressure for every student. A steady routine, enough sleep and short revision cycles help the mind stay calm and sharp.' },
  { image: asset('images/blog-2.svg'), title: 'How to build smart study habits?', text: 'Toppers rarely study the longest; they study the smartest. Planning, active recall and weekly self-tests make every hour count.' },
];

export const FACILITIES = [
  ['fa-book-open-reader', '#f6a623', 'Smart Class'], ['fa-desktop', '#7cb82f', 'Computer Lab'], ['fa-calculator', '#1e88e5', 'Maths Lab'],
  ['fa-flask-vial', '#8e24d6', 'Chemistry Lab'], ['fa-microscope', '#e53950', 'Physics Lab'], ['fa-dna', '#7a3fd1', 'Biology Lab'],
  ['fa-robot', '#f26b21', 'Robotics Lab'], ['fa-book', '#1e88e5', 'Library'], ['fa-comments', '#7cb82f', 'Doubt Desk'],
  ['fa-kit-medical', '#e53950', 'Medical Room'], ['fa-chalkboard-user', '#29a3e0', 'Auditorium'], ['fa-people-group', '#7cb82f', 'Seminar Hall'],
  ['fa-video', '#1565c0', 'Secure Campus'], ['fa-glass-water', '#111', 'RO Water'], ['fa-bus', '#f26b21', 'Transport'],
  ['fa-person-skating', '#1565c0', 'Activity Room'], ['fa-guitar', '#f26b21', 'Music Room'], ['fa-palette', '#f6a623', 'Art Studio'],
  ['fa-table-tennis-paddle-ball', '#444', 'Badminton Court'], ['fa-person-swimming', '#8e24d6', 'Swimming Pool'], ['fa-futbol', '#e53950', 'Football'],
  ['fa-baseball-bat-ball', '#8e24d6', 'Cricket'], ['fa-basketball', '#f6a623', 'Basketball'], ['fa-volleyball', '#7cb82f', 'Volleyball'],
  ['fa-bullseye', '#29a3e0', 'Archery'], ['fa-hand-fist', '#1565c0', 'Karate'], ['fa-spa', '#e53950', 'Yoga'],
  ['fa-people-arrows', '#f26b21', 'Fencing'], ['fa-horse', '#f6a623', 'Horse Riding'], ['fa-comments-dollar', '#7cb82f', 'Parents Feedback'],
].map(([icon, color, label]) => ({ icon, color, label }));

export const GRADES = ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

/* Form definitions: the Form component renders any of these and posts it to /api/enquiry */
export const FORMS = {
  enquiry: {
    kind: 'enquiry', submit: 'Send',
    success: 'Thank you! We have received your enquiry and will contact you soon.',
    fields: [
      { name: 'student', label: "Student's name", type: 'text', placeholder: 'Full name', required: true },
      { name: 'parent', label: "Parent's name", type: 'text', placeholder: 'Parent / guardian' },
      { name: 'phone', label: 'Phone number', type: 'tel', placeholder: 'Your 10-digit mobile number', required: true, validate: 'phone', inputMode: 'tel', maxLength: 16, autoComplete: 'tel' },
      { name: 'grade', label: 'Class', type: 'select', options: GRADES },
      { name: 'message', label: 'Message (optional)', type: 'textarea', placeholder: 'Tell us about your goals' },
    ],
  },
  contact: {
    kind: 'contact', submit: 'Send Message', success: 'Thanks! We will reply within one working day.',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
  },
  career: {
    kind: 'career', submit: 'Send Application', success: 'Application received. We will be in touch soon.',
    fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'position', label: 'Position', type: 'select', options: ['Mathematics Faculty', 'Physics Faculty', 'Biology Faculty', 'Academic Counsellor'] },
      { name: 'message', label: 'Cover note', type: 'textarea' },
    ],
  },
};






