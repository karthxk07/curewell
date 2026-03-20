import axios from "axios"
import { useState } from "react"


const SurgerDetailsUpdateForm = ({ surgery }) => {

  const [requestResponse, setRequestResponse] = useState({ error: false, message: "", className: "" })
  const [surgeryFormData, setSurgeryFormData] = useState({
    surgeryId: surgery.surgeryId,
    surgeryDate: surgery.surgeryDate,
    doctorId: surgery.doctorId,
    doctorName: surgery.doctorName,
    startTime: surgery.startTime,
    endTime: surgery.endTime,
    surgeryCategory: surgery.surgeryCategory,
    specializationName: surgery.specializationName
  })

  const updateSurgeryHandler = (e) => {
    e.preventDefault()

    axios.put(`http://localhost:8080/surgeries`, {
      id: parseInt(surgeryFormData.surgeryId),
      doctor: {
        doctorId: parseInt(surgeryFormData.doctorId),
      },
      surgeryDate: surgeryFormData.surgeryDate,
      startTime: surgeryFormData.startTime ? (parseInt(surgeryFormData.startTime.split(':')[0]) + parseInt(surgeryFormData.startTime.split(':')[1]) / 60).toFixed(2) : "",
      endTime: surgeryFormData.endTime ? (parseInt(surgeryFormData.endTime.split(':')[0]) + parseInt(surgeryFormData.endTime.split(':')[1]) / 60).toFixed(2) : "",
      surgeryCategory: {
        specializationCode: surgeryFormData.surgeryCategory,
      }
    }).then((response) => {
      setRequestResponse({ error: false, message: "Surgery updated successfully.", className: "alert alert-success" })
      setSurgeryFormData({ surgeryId: surgery.surgeryId, surgeryDate: surgery.surgeryDate, doctorId: surgery.doctorId, doctorName: surgery.doctorName, startTime: surgery.startTime, endTime: surgery.endTime, surgeryCategory: surgery.surgeryCategory, specializationName: surgery.specializationName })
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error updating surgery : " + err.message, className: "alert alert-danger" })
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

              <form onSubmit={updateSurgeryHandler}>
                <div className="form-group mb-4">
                  <label htmlFor="surgery_id" className="font-weight-bold">Surgery ID</label>
                  <input className="form-control" type="text" id="surgery_id" value={surgeryFormData.surgeryId} disabled></input>
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="surgery_date" className="font-weight-bold">Surgery Date</label>
                  <input className="form-control" type="date" id="surgery_date" value={surgeryFormData.surgeryDate} disabled></input>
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
                  <input className="form-control" id="surgery_category" value={surgeryFormData.specializationName} disabled />
                </div>
                <div>
                  <label htmlFor="doctor" className="font-weight-bold">Doctor</label>
                  <input className="form-control" id="doctor" value={surgeryFormData.doctorName} disabled />

                </div>

                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Update Surgery
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SurgerDetailsUpdateForm;
