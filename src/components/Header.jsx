function Header({ total, courseCount }) {
  return (
    <header className="header">
      <p className="eyebrow">CSEC - 2026 dev-bootcamp portal</p>
      <h1>
        Bootcamp <span>Directory</span>
      </h1>
      <p className="tagline">
        Digital conference badges for every builder in the cohort.
      </p>
      <p className="stats">
        {total} students · {courseCount} courses · Cohort 2026
      </p>
    </header>
  );
}

export default Header;
