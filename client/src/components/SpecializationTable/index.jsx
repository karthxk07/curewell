import { Link } from "react-router"


const SpecializationTable = ({ data }) => {
  let specializations = data
  return (
    <>

      <table className="table rounded-3 overflow-hidden">
        <thead className="thead-dark">
          <tr >
            <th scope="col">Code</th>
            <th scope="col">Specialization Name</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {specializations.length === 0 ?
            <tr>
              <td colSpan={3}>No specializations.</td>
            </tr> :
            specializations.map((specialization, idx) => {
              return (
                <tr key={idx}>
                  <th scope='row'>{specialization.specializationCode}</th>
                  <td>{specialization.specializationName}</td>
                  <td><Link to={`/doctors/${specialization.specializationCode}`} className="btn btn-primary">View Doctors</Link></td>
                </tr>
              )
            })
          }        </tbody>
      </table>
    </>
  )
}

export default SpecializationTable
