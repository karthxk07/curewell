import { useEffect, useState } from "react"
import AddDoctorForm from "../../components/AddDoctorForm"
const AddDoctorView = () => {

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(false)
    }, [])

    return (
        <>
            <div className="container mt-4 ">

                <h1 className="mb-3">Add Doctor</h1>
                {
                    loading ?
                        <div className="d-flex justify-content-center">
                            <div className="spinner-border" role="status">
                            </div>
                        </div>
                        : <AddDoctorForm />}

            </div>
        </>
    )
}


export default AddDoctorView
