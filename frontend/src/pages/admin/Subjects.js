// import { useEffect, useState } from "react";
// import API from "../../api/api";
// import { FiPlus, FiTrash2 } from "react-icons/fi";
// import "./Subjects.css"; // Import the CSS file

// export default function Subjects() {
//   const [name, setName] = useState("");
//   const [code, setCode] = useState(""); // New state for subject code
//   const [subjects, setSubjects] = useState([]);

//   const loadSubjects = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await API.get("/subject/getall", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setSubjects(res.data);
//     } catch (err) {
//       alert("Failed to load subjects");
//       console.error(err);
//     }
//   };

//   const addSubject = async () => {
//     if (!name.trim() || !code.trim()) {
//       return alert("Please enter both Subject Name and Code");
//     }
//     try {
//       const token = localStorage.getItem("token");
//       await API.post(
//         "/subject/create",
//         { name, code },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setName("");
//       setCode("");
//       loadSubjects();
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to add subject");
//       console.error(err);
//     }
//   };

// const deleteSubject = async (id) => {
//   console.log("Deleting subject ID:", id); // 🔍 debug

//   if (!window.confirm("Are you sure you want to delete this subject?")) return;

//   try {
//     const token = localStorage.getItem("token");

//     await API.delete(`/subject/delete/${id}`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     alert("Subject deleted successfully");
//     loadSubjects(); // refresh list
//   } catch (err) {
//     console.error(err.response?.data || err);
//     alert("Failed to delete subject");
//   }
// };


//   useEffect(() => {
//     loadSubjects();
//   }, []);

//   return (
//     <div className="subjects-container">
//       <div className="subjects-card">
//         <h2>Subjects Dashboard</h2>

//         <div className="subjects-form">
//           <input
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Enter Subject Name"
//           />
//           <input
//             value={code}
//             onChange={(e) => setCode(e.target.value)}
//             placeholder="Enter Subject Code"
//           />
//           <button className="add-button" onClick={addSubject}>
//             <FiPlus /> Add Subject
//           </button>
//         </div>

//         <div className="subjects-grid">
//           {subjects.map((s) => (
//             <div key={s._id} className="subject-card">
//               <h3>{s.name}</h3>
//               <p>Code: {s.code || "N/A"}</p>
//               <button
//                 className="delete-button"
//                 onClick={() => deleteSubject(s._id)}
//               >
//                 <FiTrash2 size={18} />
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import API from "../../api/api";
import { FiPlus, FiTrash2, FiEdit2, FiSearch, FiX } from "react-icons/fi";
import "./Subjects.css";

export default function Subjects() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [subjects, setSubjects] = useState([]);

  const [editId, setEditId] = useState(null);
  const [searchId, setSearchId] = useState("");

  const token = localStorage.getItem("token");

  /* ---------------- LOAD ALL SUBJECTS ---------------- */
  const loadSubjects = async () => {
    try {
      const res = await API.get("/subject/getall", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSubjects(res.data);
    } catch (err) {
      alert("Failed to load subjects");
    }
  };

  /* ---------------- ADD SUBJECT ---------------- */
  const addSubject = async () => {
    if (!name.trim() || !code.trim()) {
      return alert("Please enter both Subject Name and Code");
    }

    try {
      await API.post(
        "/subject/create",
        { name, code },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setName("");
      setCode("");
      loadSubjects();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add subject");
    }
  };

  /* ---------------- DELETE SUBJECT ---------------- */
  const deleteSubject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this subject?")) return;

    try {
      await API.delete(`/subject/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadSubjects();
    } catch (err) {
      alert("Failed to delete subject");
    }
  };

  /* ---------------- EDIT SUBJECT ---------------- */
  const startEdit = (subject) => {
    setEditId(subject._id);
    setName(subject.name);
    setCode(subject.code);
  };

  /* ---------------- UPDATE SUBJECT ---------------- */
  const updateSubject = async () => {
    if (!name.trim() || !code.trim()) {
      return alert("Please fill all fields");
    }

    try {
      await API.put(
        `/subject/update/${editId}`,
        { name, code },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditId(null);
      setName("");
      setCode("");
      loadSubjects();
    } catch (err) {
      alert("Failed to update subject");
    }
  };

  /* ---------------- SEARCH BY SUBJECT NAME ---------------- */
  const searchById = async () => {
    if (!searchId.trim()) return alert("Enter Subject name");

    try {
      const res = await API.get(`/subject/getbyname/${searchId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSubjects([res.data]);
    } catch (err) {
      alert("Subject not found");
    }
  };

  /* ---------------- RESET SEARCH ---------------- */
  const resetSearch = () => {
    setSearchId("");
    loadSubjects();
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  return (
    <div className="subjects-container">
      <div className="subjects-card">
        <h2>Subjects Dashboard</h2>

        {/* 🔍 SEARCH BY ID */}
        <div className="subjects-form">
          <input
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Search by Subject ID"
          />
          <button onClick={searchById}>
            <FiSearch /> Search
          </button>
          <button onClick={resetSearch}>
            <FiX /> Reset
          </button>
        </div>

        {/* ➕ ADD / ✏️ UPDATE */}
        <div className="subjects-form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Subject Name"
          />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter Subject Code"
          />

          {editId ? (
            <>
              <button onClick={updateSubject}>
                <FiEdit2 /> Update
              </button>
              <button
                onClick={() => {
                  setEditId(null);
                  setName("");
                  setCode("");
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addSubject}>
              <FiPlus /> Add Subject
            </button>
          )}
        </div>

        {/* 📋 SUBJECT LIST */}
        <div className="subjects-grid">
          {subjects.map((s) => (
            <div key={s._id} className="subject-card">
              <h3>{s.name}</h3>
              <p>Code: {s.code}</p>

              <div className="subject-actions">
                <button onClick={() => startEdit(s)}>
                  <FiEdit2 />
                </button>
                <button onClick={() => deleteSubject(s._id)}>
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
