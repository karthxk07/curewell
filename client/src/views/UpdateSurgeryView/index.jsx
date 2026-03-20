import { useEffect, useState } from "react"
import SurgerDetailsUpdateForm from "../../components/SurgeryDetailsUpdateForm"
import { useSearchParams } from "react-router"

const UpdateSurgeryView = () => {

    const [params] = useSearchParams()

    const [surgery, setSurgery] = useState()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setSurgery({
            surgeryId: params.get("surgeryId"),
            surgeryDate: params.get("surgeryDate"),
            doctorId: params.get("doctorId"),
            doctorName: params.get("doctorName"),
            startTime: params.get("startTime"),
            endTime: params.get("endTime"),
            surgeryCategory: params.get("surgeryCategory"),
            specializationName: params.get("specializationName")
        })
        setLoading(false)
    }, [params])

    return (
        <>
            <div className="container mt-4 ">

                <h1 className="mb-3">Update Surgery Details</h1>
                {
                    loading ?
                        <div className="d-flex justify-content-center">
                            <div className="spinner-border" role="status">
                            </div>
                        </div>
                        : <SurgerDetailsUpdateForm surgery={surgery} />}

            </div>
        </>
    )
}


export default UpdateSurgeryView
