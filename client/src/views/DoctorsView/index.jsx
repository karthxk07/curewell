import axios from "axios"
import { useEffect, useState } from "react"
import DoctorsTable from "../../components/DoctorsTable"


const DoctorsView = () => {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [requestResponse, setRequestResponse] = useState({
    className: "",
    message: ""
  })

  useEffect(() => {
    const getDoctors = () => {
      axios.get('http://localhost:8080/doctors')
        .then((res) => {
          let data = res.data
          setDoctors(data)
        })
        .catch(err => setRequestResponse({ className: "alert alert-danger", message: "Error while fetching : " + err.message }))
        .finally(setLoading(false))
    }
    getDoctors()
  }, [])

  const deleteDoctorHandler = (doctorId) => {

    axios.delete(`http://localhost:8080/doctors/${doctorId}`).then(() => {
      setRequestResponse({
        className: "alert alert-success",
        message: "Entry removed successfully"
      })
      setDoctors(doctors.filter((doctor) => doctor.doctorId !== doctorId))
    })
      .catch((err) => {
        setRequestResponse({
          className: "alert alert-danger",
          message: "Error removing the entry : " + err.message
        })
      })
  }

  return (

    <>
      <div className="container mt-4 ">

        <h1 className="mb-3">View doctors</h1>
        <div className={requestResponse.className} role="alert">
          {requestResponse.message}
        </div>
        {loading ?

          <div className="d-flex justify-content-center">
            < div className="spinner-border" role="status">
            </div>
          </div>
          : <DoctorsTable data={doctors} deleteDoctorHandler={deleteDoctorHandler} />
        }
      </div >
    </>
  )
}


export default DoctorsView
