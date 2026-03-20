import axios from "axios"
import { useState } from "react"


const DoctorDetailsUpdateForm = ({ data }) => {
  let doctor = data

  const [requestResponse, setRequestResponse] = useState({ error: false, message: "", className: "" })
  const [doctorFormData, setDoctorFormData] = useState({
    doctorId: doctor.doctorId,
    doctorName: doctor.doctorName
  })

  const updateDoctorDetails = (e) => {
    e.preventDefault()

    axios.put(`http://localhost:8080/doctors`, {
      doctorId: doctorFormData.doctorId,
      doctorName: doctorFormData.doctorName
    }).then(() => {
      setRequestResponse({ error: false, message: "Doctor details updated successfully.", className: "alert alert-success" })
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error updating doctor details : " + err.message, className: "alert alert-danger" })
    })
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm">

            <div className="card-body p-4">
              <p className="text-muted small mb-3">* All fields are mandatory</p>

              {requestResponse.className && (
                <div className={requestResponse.className} role="alert">
                  {requestResponse.message}
                </div>
              )}

              <form onSubmit={updateDoctorDetails}>
                <div className="form-group mb-3">
                  <label htmlFor="doctor_id" className="font-weight-bold">Doctor ID</label>
                  <input className="form-control bg-light" type="text" id="doctor_id" readOnly value={doctorFormData.doctorId}></input>
                </div>

                <div className="form-group mb-4">
                  <label htmlFor="doctor_name" className="font-weight-bold">Doctor Name</label>
                  <input className="form-control" type="text" id="doctor_name" value={doctorFormData.doctorName} onChange={(e) => setDoctorFormData({ ...doctorFormData, doctorName: e.target.value })}></input>
                </div>

                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Update Details
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorDetailsUpdateForm;
