import Modal from './Modal.jsx';
import Form from './Form.jsx';
import { FORMS } from '../data/content.js';

export default function EnquiryModal({ onClose }) {
  return (
    <Modal onClose={onClose} label="Admission enquiry" className="enq">
      <div className="enq-head">
        <i className="fa-solid fa-envelope-open-text" />
        <div>
          <h3>Admission Enquiry</h3>
          <p>Fill in the details and we will get back to you shortly.</p>
        </div>
      </div>
      <Form def={FORMS.enquiry} autoFocus />
    </Modal>
  );
}
