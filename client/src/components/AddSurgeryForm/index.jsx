import axios from "axios"
import { useEffect, useState } from "react"


const AddSurgeryForm = () => {

  const [requestResponse, setRequestResponse] = useState({ error: false, message: "", className: "" })
  const [surgeryFormData, setSurgeryFormData] = useState({
    surgeryDate: "",
    doctor: "",
    startTime: "",
    endTime: "",
    specializationCode: "",
  })
  const [surgeryCategories, setSurgeryCategories] = useState([])
  const [doctors, setDoctors] = useState([])

  const addSurgeryHandler = (e) => {
    e.preventDefault()

    axios.post(`http://localhost:8080/surgeries`, {
      surgeryDate: surgeryFormData.surgeryDate,
      doctorId: parseInt(surgeryFormData.doctor),
      startTime: surgeryFormData.startTime ? (parseInt(surgeryFormData.startTime.split(':')[0]) + parseInt(surgeryFormData.startTime.split(':')[1]) / 60).toFixed(2) : "",
      endTime: surgeryFormData.endTime ? (parseInt(surgeryFormData.endTime.split(':')[0]) + parseInt(surgeryFormData.endTime.split(':')[1]) / 60).toFixed(2) : "",
      specializationCode: surgeryFormData.specializationCode
    }).then((response) => {
      setRequestResponse({ error: false, message: "Surgery added successfully.", className: "alert alert-success" })
      setSurgeryFormData({ surgeryDate: "", doctor: "", startTime: "", endTime: "", specializationCode: "" })
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error adding surgery : " + err.message, className: "alert alert-danger" })
    })

  }

  const getCategoryOptions = () => {
    axios.get(`http://localhost:8080/specializations`).then((res) => {
      const specializations = res.data
      setSurgeryCategories(specializations)

    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error fetching surgery categories : " + err.message, className: "alert alert-danger" })
      return null
    })
  }

  const getDoctorsBySpecialization = (specializationCode) => {
    axios.get(`http://localhost:8080/doctors/specialization/${specializationCode}`).then((res) => {
      const data = res.data
      setDoctors(data)
      return data
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error fetching doctors for the selected specialization : " + err.message, className: "alert alert-danger" })

      return []
    })
  }

  useEffect(() => {
    getCategoryOptions()
  }, [])

  useEffect(() => {
    if (surgeryFormData.specializationCode) {
      getDoctorsBySpecialization(surgeryFormData.specializationCode)
    }
  }, [surgeryFormData.specializationCode])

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

              <form onSubmit={addSurgeryHandler}>
                <div className="form-group mb-4">
                  <label htmlFor="surgery_date" className="font-weight-bold">Surgery Date</label>
                  <input className="form-control" type="date" id="surgery_date" value={surgeryFormData.surgeryDate} onChange={(e) => setSurgeryFormData({ ...surgeryFormData, surgeryDate: e.target.value })}></input>
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="start_time" className="font-weight-bold">Start Time</label>
                  <input className="form-control" type="time" id="start_time" value={surgeryFormData.startTime} onChange={(e) => setSurgeryFormData({ ...surgeryFormData, startTime: e.target.value })}></input>
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="end_time" className="font-weight-bold">End Time</label>
                  <input className="form-control" type="time" id="end_time" value={surgeryFormData.endTime} onChange={(e) => setSurgeryFormData({ ...surgeryFormData, endTime: e.target.value })}></input>
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="surgery_category" className="font-weight-bold">Surgery Category</label>
                  <select className="form-control" id="surgery_category" value={surgeryFormData.specializationCode} onChange={(e) => {
                    setSurgeryFormData({
                      ...surgeryFormData, specializationCode: e.target.value
                      , doctor: ""
                    })
                  }}>
                    <option value="">Select a category</option>
                    {surgeryCategories.map((category) => (
                      <option key={category.specializationCode} value={category.specializationCode}>{category.specializationName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="doctor" className="font-weight-bold">Doctor</label>
                  <select className="form-control" id="doctor" value={surgeryFormData.doctor} onChange={(e) => setSurgeryFormData({ ...surgeryFormData, doctor: e.target.value })} disabled={!surgeryFormData.specializationCode}>
                    <option value="">Select a doctor</option>
                    {doctors.map((doctor) => (
                      <option key={doctor.doctorId} value={doctor.doctorId}>{doctor.doctorName}</option>
                    ))}
                  </select>
                </div>

                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Add Surgery
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddSurgeryForm;
