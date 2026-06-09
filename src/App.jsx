import React, { useState } from "react";

export default function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    course: ""
  });

  const [students, setStudents] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.rollNo || !formData.course) {
      alert("Please fill all fields");
      return;
    }

    setStudents([...students, { ...formData, id: Date.now() }]);
    setFormData({ name: "", rollNo: "", course: "" });
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div style={styles.page}>
      <style>{`
        @media (max-width: 640px) {
          .input-grid { grid-template-columns: 1fr !important; }
          .table-wrapper { overflow-x: auto; }
        }
        .submit-btn:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }
        .del-btn:hover {
          background: #ff4757 !important;
          transform: scale(1.05);
        }
        .input-field:focus {
          border-color: #667eea !important;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
        }
      `}</style>

      <div style={styles.wrapper}>
        <div style={styles.header}>
          <h1 style={styles.title}>Student Manager</h1>
          <p style={styles.subtitle}>Add and manage student records</p>
        </div>

        <div style={styles.formCard}>
          <form onSubmit={handleSubmit}>
            <div style={styles.inputGrid} className="input-grid">
              <div>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter name"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.input}
                  className="input-field"
                />
              </div>
              <div>
                <label style={styles.label}>Roll Number</label>
                <input
                  type="number"
                  name="rollNo"
                  placeholder="Enter roll no"
                  value={formData.rollNo}
                  onChange={handleChange}
                  style={styles.input}
                  className="input-field"
                />
              </div>
              <div>
                <label style={styles.label}>Course</label>
                <input
                  type="text"
                  name="course"
                  placeholder="Enter course"
                  value={formData.course}
                  onChange={handleChange}
                  style={styles.input}
                  className="input-field"
                />
              </div>
            </div>

            <button type="submit" style={styles.submitBtn} className="submit-btn">
              Save Student
            </button>
          </form>
        </div>

        {students.length > 0 && (
          <div style={styles.tableCard}>
            <h2 style={styles.tableTitle}>Student List ({students.length})</h2>
            <div className="table-wrapper">
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>S.No</th>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Roll No</th>
                    <th style={styles.th}>Course</th>
                    <th style={styles.th} style={{textAlign: "center"}}>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={student.id} style={styles.tr}>
                      <td style={styles.td}>{index + 1}</td>
                      <td style={styles.td}>{student.name}</td>
                      <td style={styles.td}>{student.rollNo}</td>
                      <td style={styles.td}>{student.course}</td>
                      <td style={{...styles.td, textAlign: "center"}}>
                        <button 
                          onClick={() => deleteStudent(student.id)}
                          style={styles.delBtn}
                          className="del-btn"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  wrapper: {
    maxWidth: "900px",
    margin: "0 auto"
  },
  header: {
    textAlign: "center",
    marginBottom: "35px"
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#f8fafc",
    margin: "0 0 8px 0"
  },
  subtitle: {
    fontSize: "15px",
    color: "#94a3b8",
    margin: 0
  },
  formCard: {
    background: "#1e293b",
    borderRadius: "16px",
    padding: "30px",
    marginBottom: "30px",
    border: "1px solid #334155",
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
  },
  inputGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "18px",
    marginBottom: "25px"
  },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "#cbd5e1",
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "#f8fafc",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s",
    boxSizing: "border-box"
  },
  submitBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    color: "#fff",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(79, 70, 229, 0.3)"
  },
  tableCard: {
    background: "#1e293b",
    borderRadius: "16px",
    padding: "30px",
    border: "1px solid #334155",
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
  },
  tableTitle: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#f8fafc",
    margin: "0 0 20px 0"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "550px"
  },
  th: {
    padding: "14px",
    textAlign: "left",
    fontSize: "12px",
    fontWeight: "700",
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    borderBottom: "2px solid #334155"
  },
  tr: {
    transition: "background 0.2s"
  },
  td: {
    padding: "16px 14px",
    color: "#e2e8f0",
    fontSize: "15px",
    borderBottom: "1px solid #334155"
  },
  delBtn: {
    padding: "6px 10px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "700",
    transition: "all 0.2s"
  }
}; 