import axios from "axios"
import { useState } from "react"


const AddDoctorForm = () => {

  const [requestResponse, setRequestResponse] = useState({ error: false, message: "", className: "" })
  const [doctorFormData, setDoctorFormData] = useState({
    doctorName: ""
  })

  const addDoctorHandler = (e) => {
    e.preventDefault()

    axios.post(`http://localhost:8080/doctors`, {
      doctorName: doctorFormData.doctorName
    }).then((response) => {
      setRequestResponse({ error: false, message: "Doctor added successfully.", className: "alert alert-success" })
      setDoctorFormData({ doctorName: "" })
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error adding doctor : " + err.message, className: "alert alert-danger" })
    })

  }


  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm">

            <div className="card-body p-4">

              {requestResponse.className && (
                <div className={requestResponse.className} role="alert">
                  {requestResponse.message}
                </div>
              )}

              <form onSubmit={addDoctorHandler}>
                <div className="form-group mb-4">
                  <label htmlFor="doctor_name" className="font-weight-bold">Doctor Name</label>
                  <input className="form-control" type="text" id="doctor_name" value={doctorFormData.doctorName} onChange={(e) => setDoctorFormData({ ...doctorFormData, doctorName: e.target.value })}></input>
                </div>

                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Add Doctor
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddDoctorForm;
