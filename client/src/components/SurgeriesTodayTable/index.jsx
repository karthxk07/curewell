import { Link } from "react-router"


const SurgeriesTodayTable = ({ data }) => {
  let surgeries = data
  return (
    <>

      <table className="table rounded-3 overflow-hidden">
        <thead className="thead-dark">
          <tr >
            <th scope="col">Surgery ID</th>
            <th scope="col">Doctor ID</th>
            <th scope="col">Doctor Name</th>
            <th scope="col">Surgery Date</th>
            <th scope="col">Start Time</th>
            <th scope="col">End Time</th>
            <th scope="col">Specialization</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {surgeries.length === 0 ?
            <tr>
              <td colSpan={3}>No surgeries scheduled today.</td>
            </tr> :
            surgeries.map((surgery, idx) => {
              return (
                <tr key={idx}>
                  <th scope='row'>{surgery.id}</th>
                  <td>{surgery.doctor.doctorId}</td>
                  <td>{surgery.doctor.doctorName}</td>
                  <td>{surgery.surgeryDate}</td>
                  <td>{surgery.startTime}</td>
                  <td>{surgery.endTime}</td>
                  <td>{surgery.surgeryCategory.specializationName}</td>
                  <td><Link to={`/surgeries/update?surgeryId=${surgery.id}&surgeryDate=${surgery.surgeryDate}&doctorId=${surgery.doctor.doctorId}&doctorName=${surgery.doctor.doctorName}&startTime=${surgery.startTime}&endTime=${surgery.endTime}&surgeryCategory=${surgery.surgeryCategory.specializationCode}&specializationName=${surgery.surgeryCategory.specializationName}`} className="btn btn-primary">Update Details</Link></td>
                </tr>
              )
            })
          }        </tbody>
      </table>
    </>
  )
}

export default SurgeriesTodayTable
