import PropTypes from "prop-types";
import Statbadge from "./StatBadge"
import CourseTag from "./Coursetag";

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses
}){
  return (

    <div className="student-card">
        <div className="avatar">
            {avatar}
        </div>
        <h2>{name}</h2>
        
     <p>ID: {id}</p>

      <p>Major: {major}</p>
      <Statbadge label="CGPA" value ={gpa.toFixed(2)} />
      <div className="courses">
        {
            courses.map((course,index)=> (
                <CourseTag  key={index}
            courseName={course}
            color="#2563eb" />
            ))
        }
      </div>

    </div>)
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.string
  ).isRequired
};
export default StudentCard