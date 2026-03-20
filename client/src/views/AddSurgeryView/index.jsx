import { useEffect, useState } from "react"
import AddSurgeryForm from "../../components/AddSurgeryForm"

const AddSurgeryView = () => {

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(false)
    }, [])

    return (
        <>
            <div className="container mt-4 ">

                <h1 className="mb-3">Add Surgery</h1>
                {
                    loading ?
                        <div className="d-flex justify-content-center">
                            <div className="spinner-border" role="status">
                            </div>
                        </div>
                        : <AddSurgeryForm />}

            </div>
        </>
    )
}


export default AddSurgeryView
