import { studentData } from '../data/studentData';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p className="footer-text" style={{ fontWeight: 600 }}>
          {studentData.name} &bull; Student ID: {studentData.studentId}
        </p>
        <p className="footer-text" style={{ fontSize: '0.85rem', opacity: 0.8 }}>
          University Academic Learning Portfolio &bull; Professional Skills Module &bull; {studentData.academicYear}
        </p>
        <p className="footer-text" style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '8px' }}>
          &copy; {currentYear} All Rights Reserved. Built with React &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
