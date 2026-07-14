import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [students, setStudents] = useState([]);

  const handleInsert = () => {
    if (name === "" || regNo === "") {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      regNo: regNo,
    };

    setStudents([...students, newStudent]);
    setName("");
    setRegNo("");
  };

  return (
    <div className="container">

      <div className="card">

        <h1>Student Details</h1>
        <p>Enter Student Information</p>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Register Number"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
        />

        <button onClick={handleInsert}>
          INSERT
        </button>

      </div>

      <div className="table-box">

        <h2>Stored Students</h2>

        <table>

          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Register Number</th>
            </tr>
          </thead>

          <tbody>

            {students.length === 0 ? (
              <tr>
                <td colSpan="3">No Data Available</td>
              </tr>
            ) : (
              students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.regNo}</td>
                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;