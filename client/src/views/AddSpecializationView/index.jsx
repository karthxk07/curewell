import { useEffect, useState } from "react"
import AddSpecializationForm from "../../components/AddSpecializationForm"
const AddSpecializationView = () => {

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(false)
    }, [])

    return (
        <>
            <div className="container mt-4 ">

                <h1 className="mb-3">Add Specialization</h1>
                {loading ?
                    <div className="d-flex justify-content-center">
                        <div className="spinner-border" role="status">
                        </div>
                    </div>
                    : <AddSpecializationForm />}

            </div>
        </>
    )
}


export default AddSpecializationView
