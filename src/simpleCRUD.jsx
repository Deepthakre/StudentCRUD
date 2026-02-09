import { useState } from "react";


function SimpleCrud(){
  const [students,setStudents]=useState([]);
  const [name,setName]=useState("");
  const [editId ,setEditId]=useState(null);

  const handleAdd =()=>{
    if(name.trim()==="") return;

    if(editId !==null){
      const updatedStudents = students.map((student)=>
       student.id===editId?{...student,name:name}:student
      );
      setStudents(updatedStudents);
      setEditId(null); 
    }else{

    const newStudent = {
          id:Date.now(),
          name:name
    };

    setStudents([...students,newStudent]);
    setName("");
  }
  }

  const handleEdit =(student)=>{
      setName(student.name);
      setEditId(student.id);
  }

  const handleDelete = (id) => {
  setStudents(students.filter((s) => s.id !== id));
};

  
  return(<>
    <h1> CRUD Student </h1>
      <input type="text" placeholder="enter name" value={name} onChange={(e)=>setName(e.target.value)}/>
      <button onClick={handleAdd}>
  {editId ? "Update student" : "Add student"}
</button>

        <ul>
        {students.map((student) => (
          <li key={student.id}>
            
            {student.name}
          <button onClick={() => handleEdit(student)}>Edit</button>
          <button onClick={() => handleDelete(student.id)}>Delete</button>
          </li>
          
        ))}
      </ul>
  </>)
}

export default SimpleCrud;
;



















































































// function App() {

//   // 1️⃣ Students list
//   const [students, setStudents] = useState([]);

//   // 2️⃣ Input field value
//   const [name, setName] = useState("");

//   // 3️⃣ Edit mode (kis student ko edit kar rahe hain)
//   const [editId, setEditId] = useState(null);

//   // 4️⃣ Add or Update student
//   const handleAdd = () => {

//     if (name.trim() === "") return;

//     // EDIT MODE
//     if (editId !== null) {
//       const updatedStudents = students.map((student) =>
//         student.id === editId
//           ? { ...student, name: name }
//           : student
//       );

//       setStudents(updatedStudents);
//       setEditId(null);

//     } 
//     // ADD MODE
//     else {
//       const newStudent = {
//         id: Date.now(),
//         name: name
//       };

//       setStudents([...students, newStudent]);
//     }

//     setName("");
//   };

//   // 5️⃣ Delete student
//   const handleDelete = (id) => {
//     const remainingStudents = students.filter(
//       (student) => student.id !== id
//     );
//     setStudents(remainingStudents);
//   };

//   // 6️⃣ Edit student
//   const handleEdit = (student) => {
//     setName(student.name);
//     setEditId(student.id);
//   };

//   return (
//     <>
//       <h2>Student CRUD App</h2>

//       <input
//         type="text"
//         placeholder="Enter student name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <button onClick={handleAdd}>
//         {editId ? "Update" : "Add"}
//       </button>

//       <ul>
//         {students.map((student) => (
//           <li key={student.id}>
//             {student.name}
//             <button onClick={() => handleEdit(student)}>Edit</button>
//             <button onClick={() => handleDelete(student.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

// export default App;
