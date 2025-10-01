import React, { useState } from "react";

function CollegeAdmissionForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    admissionType: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, phone, course, admissionType } = formData;
    if (!fullName || !email || !phone || !course || !admissionType) {
      alert("Please fill all the fields!");
      return;
    }

    alert(`Full Name: ${fullName}
Email: ${email}
Phone: ${phone}
Course: ${course}
Admission Type: ${admissionType}`);
  };

  const handleClear = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      course: "",
      admissionType: ""
    });
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "5px",
    marginBottom: "15px",
    borderRadius: "10px",
    fontSize: "14px"
  };

  const buttonStyle = {
    padding: "12px 25px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
    transition: "0.2s"
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #ffffffff 0%, #fafafaff 100%)",
      fontFamily: "Arial, sans-serif",
      padding: "50px"
    }}>
      <div style={{
        maxWidth: "500px",
        width: "100%",
        backgroundColor: "white",
        background: "linear-gradient(135deg, #ba0b6eff 0%, #8c0848ff 100%)",
        borderRadius: "15px",
        padding: "40px 30px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        border: "3px solid #efb700ff",
        position: "relative"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#decdcdff" }}>ADMISSION FORM</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name:</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Enter your full name"
            />
          </div>
          <div>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Enter your phone number"
            />
          </div>
          <div>
            <label>Course:</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="">Select a course</option>
              <option value="B.Tech">B.Tech</option>
              <option value="B.Tech">MBA</option>
              <option value="B.Sc">B.Sc</option>
              <option value="B.Com">B.Com</option>
              
            </select>
          </div>
          <div>
            <label>Admission Type:</label>
            <select
              name="admissionType"
              value={formData.admissionType}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="">Select admission type</option>
              <option value="Regular">Regular</option>
              <option value="Management Quota">Management Quota</option>
              <option value="Scholarship">Scholarship</option>
            </select>
          </div>
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button
              type="submit"
              style={{ ...buttonStyle, backgroundColor: "#f17019ff", color: "white", marginRight: "10px" }}
              onMouseOver={(e) => e.target.style.backgroundColor = "#aeb014ff"}
              onMouseOut={(e) => e.target.style.backgroundColor = "#a9af00ff"}
            >
              Submit
            </button>

             <button
              type="button"
              onClick={handleClear}
              style={{ ...buttonStyle, backgroundColor: "#0ae6d7ff", color: "white" }}
              onMouseOver={(e) => e.target.style.backgroundColor = "#09d6d3ff"}
              onMouseOut={(e) => e.target.style.backgroundColor = "#26ea2cff"}
            >
              Clear
            </button>
            
          </div>
        </form>
      </div>
    </div>
  );
}

function App() {
  return (
    <CollegeAdmissionForm />
  );
}

export default App;
