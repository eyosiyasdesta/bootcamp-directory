import { useState } from "react";

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !course.trim()) return;
    onAdd({ name: name.trim(), email: email.trim(), course: course.trim() });
    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        placeholder="Full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <button type="submit">＋ Add student</button>
    </form>
  );
}

export default AddStudentForm;
