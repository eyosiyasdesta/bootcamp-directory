import { useState } from "react";
import { studentsData } from "./data/students";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

function App() {
  const [students] = useState(studentsData);
  const [search, setSearch] = useState("");

  const query = search.toLowerCase().trim();
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query),
  );

  return (
    <div className="app">
      <Header />
      <SearchBar search={search} onSearchChange={setSearch} />
      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;
