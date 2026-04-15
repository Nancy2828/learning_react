import SubjectList from "./SubjectList";
import { useState } from "react";
import { calculateTotal as Caltot ,getStatus } from "../utils/studentUtils";
function StudentCard({name : myname, age = 20, className, subjects}) {
  const total = Caltot(subjects);
  const [status, setStatus] = useState(getStatus(total));
  return (
  <>
  <div className="card">
  <h2>Student Details</h2>
  <p><strong>Name:</strong>{myname}</p> 
  <p><strong>Age:</strong> {age}</p>
  <p><strong>Class:</strong> {className}</p>
  <hr/>
  <SubjectList subjects={subjects} />
  <h3>Total: {total}</h3>
   <h3>Status: {status}</h3>
  </div>
  </>
  );
}
export default StudentCard;