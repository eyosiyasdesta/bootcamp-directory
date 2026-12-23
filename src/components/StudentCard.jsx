function StudentCard({ name, email, course, studentId }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <article className="student-card">
      <div className="avatar">{initials}</div>
      <h2>{name}</h2>
      <p className="course">{course}</p>
      <p>📧 {email}</p>
      <p className="student-id">🆔 {studentId}</p>
    </article>
  );
}

export default StudentCard;
