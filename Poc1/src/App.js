import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import students from "./data/studentData";
function App() {
  return (
    <>
       <Header />
      {students.map((student, index) => (
        <StudentCard
          key={index}
          name={student.name}
          age={student.age}
          className={student.class}
          subjects={student.subjects}
        />
      ))}
    </>
  );
}
export default App;