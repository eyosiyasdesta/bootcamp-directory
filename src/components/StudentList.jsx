import StudentCard from "./StudentCard";

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="no-results"> No students found.</p>;
  }

  return (
    <section className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          email={student.email}
          course={student.course}
          studentId={student.studentId}
        />
      ))}
    </section>
  );
}

export default StudentList;
