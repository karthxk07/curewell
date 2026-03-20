import { useEffect, useState } from "react"
import DoctorDetailsUpdateForm from "../../components/DoctorDetailsUpdateForm"
import { useSearchParams } from "react-router"
const UpdateDoctorsView = () => {

  const [params] = useSearchParams();
  const [doctor, setDoctor] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState({ error: false, message: "" })

  useEffect(() => {
    setDoctor({
      doctorId: params.get("doctorId"),
      doctorName: params.get("doctorName")
    })
    setLoading(false)
  }, [params])

  return (
    <>
      <div className="container mt-4 ">

        <h1 className="mb-3">Update Doctor details</h1>
        {
          error.error ?
            <div class="alert alert-danger" role="alert">
              {error.message}
            </div>
            : loading ?
              <div className="d-flex justify-content-center">
                <div className="spinner-border" role="status">
                </div>
              </div>
              : <DoctorDetailsUpdateForm data={doctor} />}

      </div>
    </>
  )
}


export default UpdateDoctorsView
