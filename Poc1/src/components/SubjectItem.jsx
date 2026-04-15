function SubjectItem(props){
  return(
    <>
      <li>
        {props.name}: {props.marks}
      </li>
    </>
  );
}
export default SubjectItem;
