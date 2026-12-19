import PropTypes from "prop-types";
import StatBadge from "./StatBadge";

function DashboardHeader({ totalStudents }) {
  return (
    <header className="header" id="home">

      <h1>Student Dashboard</h1>

      <p>Manage your academic information</p>

      <nav>
        <a href="#home">Home</a>
        <a href="#students">Students</a>
        <a href="#about">About</a>
      </nav>

      <StatBadge
        label="Total Students"
        value={totalStudents}
      />

    </header>
  );
}

DashboardHeader.propTypes = {
  totalStudents: PropTypes.number.isRequired
};

export default DashboardHeader;