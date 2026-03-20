import { Link } from "react-router"


const DoctorsSpecializationTable = ({ data , deleteDoctorSpecialization}) => {
    let doctors = data
    return (
        <>

            <table className="table rounded-3 overflow-hidden">
                <thead className="thead-dark">
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">Name</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.length === 0 ?
                        <tr>
                            <td colSpan={3} >No doctors.</td>
                        </tr> :
                        doctors.map((doctor, idx) => {
                            return (
                                <tr key={idx}>
                                    <th scope='row'>{doctor.doctorId}</th>
                                    <td>{doctor.doctorName}</td>
                                    <td>
                                        <Link to={`/doctors/update/?doctorId=${doctor.doctorId}&doctorName=${doctor.doctorName}`} className="btn btn-primary mr-2">Update Details</Link>
                                        <button className="btn btn-danger ml-2" onClick={() => deleteDoctorSpecialization(doctor.doctorId)}>
                                            Delete Specialization
                                        </button>
                                    </td>
                                </tr>
                            )
                        })
                    }        </tbody>
            </table>
        </>
    )
}

export default DoctorsSpecializationTable
