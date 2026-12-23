import { useState } from "react";
import { studentsData } from "./data/students";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CourseFilter from "./components/CourseFilter";
import StudentList from "./components/StudentList";
import AddStudentForm from "./components/AddStudentForm";

function App() {
  const [students, setStudents] = useState(studentsData);
  const [search, setSearch] = useState("");
  const [activeCourse, setActiveCourse] = useState("All");

  const courses = ["All", ...new Set(students.map((s) => s.course))];
  const query = search.toLowerCase().trim();

  const filteredStudents = students.filter(
    (s) =>
      (activeCourse === "All" || s.course === activeCourse) &&
      (s.name.toLowerCase().includes(query) ||
        s.course.toLowerCase().includes(query)),
  );
  const addStudent = (s) => {
    setStudents((prev) => [
      { ...s, id: Date.now(), studentId: `BC-${1001 + prev.length}` },
      ...prev,
    ]);
  };
  return (
    <div className="app">
      <Header total={students.length} courseCount={courses.length - 1} />
      <SearchBar search={search} onSearchChange={setSearch} />
      <AddStudentForm onAdd={addStudent} />
      <p className="count">
        Showing {filteredStudents.length} of {students.length} students
      </p>
      <CourseFilter
        courses={courses}
        active={activeCourse}
        onChange={setActiveCourse}
      />
      <StudentList students={filteredStudents} />
      <footer className="footer">Built with React ⚛</footer>
    </div>
  );
}

export default App;
