import axios from "axios";
import { useEffect, useState } from "react"
import SpecializationsTable from "../../components/SpecializationTable"
const SpecializationView = () => {

  const [specializations, setSpecializations] = useState([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState({ error: false, message: "" })

  useEffect(() => {
    const getSpecializations = () => {
      axios.get("http://localhost:8080/specializations")
        .then(res => {
          let data = res.data
          setSpecializations(data)
        })
        .catch(err => {
          setError({ error: true, message: err.message })
        })
        .finally(() => {
          setLoading(false)
        })
    }
    getSpecializations()
  }, [])

  return (
    <>
      <div className="container mt-4 ">

        <h1 className="mb-3">Specializations</h1>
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
              : <SpecializationsTable data={specializations} />
        }

      </div>
    </>
  )
}


export default SpecializationView
