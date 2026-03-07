function Student (props){
return(
<div>
    <p>Name: {props.name}</p>
    <p>Age: {props.age}</p>
    <p>Student: {props.isStudent ? "Yes" : "No"}</p>
</div>
)
}
Student.prototype={
    name: protoType.string,
    age: protoType.number,
    isStudent:protoType.bool,
}
export default Student