import axios from "axios"
import { useState } from "react"


const AddSpecializationForm = () => {

  const [requestResponse, setRequestResponse] = useState({ error: false, message: "", className: "" })
  const [specializationFormData, setSpecializationFormData] = useState({
    specializationCode: "",
    specializationName: ""
  })

  const addSpecializationHandler = (e) => {
    e.preventDefault()

    axios.post(`http://localhost:8080/specializations`, {
      specializationCode: specializationFormData.specializationCode,
      specializationName: specializationFormData.specializationName
    }).then((response) => {
      setRequestResponse({ error: false, message: "Specialization added successfully.", className: "alert alert-success" })
      setSpecializationFormData({ specializationCode: "", specializationName: "" })
    }).catch((err) => {
      setRequestResponse({ error: true, message: "Error adding specialization : " + err.message, className: "alert alert-danger" })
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

              <form onSubmit={addSpecializationHandler}>
                <div className="form-group mb-4">
                  <label htmlFor="specialization_code" className="font-weight-bold">Specialization Code (Three letter Acronym)</label>
                  <input className="form-control" type="text" id="specialization_code" value={specializationFormData.specializationCode} onChange={(e) => setSpecializationFormData({ ...specializationFormData, specializationCode: e.target.value })}></input>
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="specialization_name" className="font-weight-bold">Specialization Name</label>
                  <input className="form-control" type="text" id="specialization_name" value={specializationFormData.specializationName} onChange={(e) => setSpecializationFormData({ ...specializationFormData, specializationName: e.target.value })}></input>
                </div>

                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Add Specialization
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddSpecializationForm;
