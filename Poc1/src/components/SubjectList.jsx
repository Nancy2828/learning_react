import SubjectItem from "./SubjectItem";
function SubjectList({ subjects }) {
  return (
    <>
      <h3>Subjects:</h3>
      <ul>
        {subjects.map((sub, index) =>(
          <SubjectItem
            key={index}
            name={sub.name}
            marks={sub.marks}
          />
        ))}
      </ul>
    </>
  );
}
export default SubjectList;