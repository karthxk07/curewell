import axios from "axios"
import { useEffect, useState } from "react"


const AddDoctorForm = () => {

  const [requestResponse, setRequestResponse] = useState({ error: false, message: "", className: "" })
  const [doctorFormData, setDoctorFormData] = useState({
    doctorId: "",
    specializationCode: "",
    specializationDate: ""
  })
  const [specializations, setSpecializations] = useState([])


  const addDoctorSpecializationHandler = (e) => {
    e.preventDefault()



    axios.post(`http://localhost:8080/doctors/${doctorFormData.doctorId}/specializations`, {
      specializationCode: doctorFormData.specializationCode,
      specializationDate: doctorFormData.specializationDate.toString()
    }).then(() => {
      setRequestResponse({ error: false, message: "Doctor specialization added successfully.", className: "alert alert-success" })
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error assigning specialization to doctor : " + err.response.data.message, className: "alert alert-danger" })
    })



  }

  const getSpecializationOptions = () => {
    axios.get(`http://localhost:8080/specializations`).then((res) => {
      const specializations = res.data
      setSpecializations(specializations)
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error fetching specializations : " + err.message, className: "alert alert-danger" })
    })
  }

  useEffect(() => {
    getSpecializationOptions()
  }, [])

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

              <form onSubmit={addDoctorSpecializationHandler}>
                <div className="form-group mb-4">
                  <label htmlFor="doctor_id" className="font-weight-bold">Doctor ID</label>
                  <input className="form-control" type="text" id="doctor_id" value={doctorFormData.doctorId} onChange={(e) => setDoctorFormData({ ...doctorFormData, doctorId: e.target.value })}></input>
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="specialization" className="font-weight-bold">Specialization</label>
                  <select className="form-control" id="specialization" value={doctorFormData.specializationCode} onChange={(e) => setDoctorFormData({ ...doctorFormData, specializationCode: e.target.value })}>
                    <option value="">Select a specialization</option>
                    {specializations.map((specialization) => (
                      <option key={specialization.specializationCode} value={specialization.specializationCode}>
                        {specialization.specializationName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="specialization_date" className="font-weight-bold">Specialization Date</label>
                  <input className="form-control" type="date" id="specialization_date" value={doctorFormData.specializationDate} onChange={(e) => setDoctorFormData({ ...doctorFormData, specializationDate: e.target.value })}></input>
                </div>
                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Add Doctor Specialization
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
