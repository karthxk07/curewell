import axios from "axios";
import { useEffect, useState } from "react"
import SurgeriesTodayTable from "../../components/SurgeriesTodayTable";

const SurgeriesTodayView = () => {

  const [surgeries, setSurgeries] = useState([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState({ error: false, message: "" })

  useEffect(() => {
    const getSurgeries = () => {
      axios.get("http://localhost:8080/surgeries/today")
        .then(res => {
          let data = res.data
          setSurgeries(data)
        })
        .catch(err => {
          setError({ error: true, message: err.message })
        })
        .finally(() => {
          setLoading(false)
        })
    }
    getSurgeries()
  }, [])

  return (
    <>
      <div className="container mt-4 ">

        <h1 className="mb-3">Surgeries Today</h1>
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
              : <SurgeriesTodayTable data={surgeries} />
        }

      </div>
    </>
  )
}


export default SurgeriesTodayView
