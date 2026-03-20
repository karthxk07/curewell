import axios from "axios"
import { useEffect, useState } from "react"
import DoctorsSpecializationTable from "../../components/DoctorsSpecializationTable"
import { useParams } from "react-router"


const DoctorsSpecializationView = () => {

    const { specializationCode } = useParams()

    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(true)
    const [requestResponse, setRequestResponse] = useState({
    className: "",
    message: ""
  })

    useEffect(() => {
        const getDoctors = () => {
            axios.get(`http://localhost:8080/doctors/specialization/${specializationCode}`)
                .then((res) => {
                    let data = res.data
                    setDoctors(data)
                })
                .catch(err => setRequestResponse({ className: "alert alert-danger", message: err.message }))
                .finally(setLoading(false))
        }
        getDoctors()
    }, [specializationCode])

    const deleteDoctorSpecialization = (doctorId) => {
        axios.delete(`http://localhost:8080/doctors/${doctorId}/specializations/${specializationCode}`)
            .then((res) => {
                setRequestResponse({ className: "alert alert-success", message: "Doctor specialization deleted successfully" })
                setDoctors(doctors.filter(doctor => doctor.doctorId !== doctorId))
            })
            .catch(err => setRequestResponse({ className: "alert alert-danger", message: err.message }))
    }

    return (

        <>
            <div className="container mt-4 ">

                <h1 className="mb-3">View doctors with specialization - {specializationCode}</h1>
              
                        <div className={requestResponse.className} role="alert">
                            {requestResponse.message}
                        </div>
                        
                        {loading ?
                            <div className="d-flex justify-content-center">
                                < div className="spinner-border" role="status">
                                </div>
                            </div>
                            : <DoctorsSpecializationTable data={doctors}  deleteDoctorSpecialization={deleteDoctorSpecialization}/>
                }
            </div >
        </>
    )
}


export default DoctorsSpecializationView
