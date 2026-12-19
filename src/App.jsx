import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import students from "./data/student";
import "./App.css";

function App() {
  return (
    <div className="app">

      <DashboardHeader
        totalStudents={students.length}
      />

      <main className="container">

        <h2 id="students">All Students</h2>

        <div className="student-grid">

          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              id={student.id}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              courses={student.courses}
            />
          ))}

        </div>

      </main>

      <footer id="about">
        Student Dashboard | React Lab Project
      </footer>

    </div>
  );
}

export default App;