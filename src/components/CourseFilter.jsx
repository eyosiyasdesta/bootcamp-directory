function CourseFilter({ courses, active, onChange }) {
  return (
    <div className="chips">
      {courses.map((c) => (
        <button
          key={c}
          className={`chip ${active === c ? "active" : ""}`}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

export default CourseFilter;
