import { useEffect, useState } from "react"
import AddDoctorSpecializationForm from "../../components/AddDoctorSpecializationForm"
const AddDoctorSpecializationView = () => {

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(false)
  }, [])

  return (
    <>
      <div className="container mt-4 ">

        <h1 className="mb-3">Add Doctor Specialization</h1>
        {
          loading ?
            <div className="d-flex justify-content-center">
              <div className="spinner-border" role="status">
              </div>
            </div>
            : <AddDoctorSpecializationForm />}

      </div>
    </>
  )
}


export default AddDoctorSpecializationView
