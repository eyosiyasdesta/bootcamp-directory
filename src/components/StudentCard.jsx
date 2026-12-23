const ACCENTS = [
  "#ff5a36",
  "#2f6bff",
  "#12a150",
  "#d98f00",
  "#8a4fff",
  "#e0359b",
];

function accentFor(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return ACCENTS[h % ACCENTS.length];
}

function StudentCard({ name, email, course, studentId }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <article className="badge" style={{ "--accent": accentFor(course) }}>
      <div className="slot"></div>
      <div className="badge-top">
        <span>COHORT 2026</span>
        <span className="pulse"></span>
      </div>
      <div className="avatar">{initials}</div>
      <h2>{name}</h2>
      <span className="course-pill">{course}</span>
      <p className="email">✉ {email}</p>
      <div className="barcode">
        <div className="bars"></div>
        <span>{studentId}</span>
      </div>
    </article>
  );
}

export default StudentCard;
