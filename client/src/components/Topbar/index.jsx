import { Link } from "react-router"

const Topbar = () => {

  return (<>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <Link className="navbar-brand" to="/">Cure-well</Link>
      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item ">
            <Link className="nav-link" to="/doctors">View Doctors</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/specializations">View Specializations</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/surgeries/today">View Today's Surgery</Link>
          </li>
          <li class="nav-item dropdown">
            <span class="nav-link dropdown-toggle" role="button" data-toggle="dropdown" aria-expanded="false">
              Add
            </span>
            <div class="dropdown-menu">
              <Link className="dropdown-item" to="/doctors/add">Add Doctor</Link>
              <Link className="dropdown-item" to="/specializations/add">Add Specializations</Link>
              <Link className="dropdown-item" to="/surgeries/add">Add Surgery</Link>
              <Link className="dropdown-item" to="/doctor/specializations/add">Add Doctor Specialization</Link>
            </div>
          </li>


        </ul>
      </div>
    </nav>
  </>)
}

export default Topbar
