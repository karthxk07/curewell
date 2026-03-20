import { Link } from "react-router"

function HomeView() {
  return (
    <>
      <div class="jumbotron jumbotron-fluid">
        <div class="container">
          <h1 class="display-4">Cure-well</h1>
          <p class="lead">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. </p>

        </div>
      </div>
      <div className="container">
        <div className="row mx-5 my-5">
          <div className="col">
            <div class="card"  >
              <img src="https://imgs.search.brave.com/tdkhHI4-0TlpU10xetytAQ8_tBdKjMumvCRMGBmlDDE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG5p/Lmljb25zY291dC5j/b20vaWxsdXN0cmF0/aW9uL3ByZW1pdW0v/dGh1bWIvbWFsZS1k/b2N0b3Itc2hvd2lu/Zy1yZXBvcnQtaWxs/dXN0cmF0aW9uLXN2/Zy1kb3dubG9hZC1w/bmctNzY5MzA2Ni5w/bmc" className="card-img-top" alt="view doctors" style={{ aspectRatio: 1, objectFit: 'contain' }} />
              <div class="card-body">
                <h5 class="card-title">View Doctors</h5>
                <p class="card-text">Lorem ipsum dolor sit amet consectetur adipiscing elit. </p>
                <Link to='/doctor' >View doctors</Link>
              </div>
            </div>
          </div>
          <div className="col">
            <div class="card"  >
              <img src="https://media.gettyimages.com/id/1446024255/vector/healthcare-service-female-doctor.jpg?s=612x612&w=0&k=20&c=bM-0Rf1YhzJcJsqs3ymegH8iHR54akMF5S_bJfo2EnY=" className="card-img-top" alt="doctors specializations" style={{ aspectRatio: 1, objectFit: 'cover' }} />
              <div class="card-body">
                <h5 class="card-title">View Specializations</h5>
                <p class="card-text">Lorem ipsum dolor sit amet consectetur adipiscing elit.</p>
                <Link to='/specializations' >View Specializations</Link>
              </div>

            </div>
          </div>

          <div className="col">
            <div class="card"  >
              <img src="https://media.gettyimages.com/id/842467082/vector/empty-doctors-examination-room-with-furniture-and-equipment.jpg?s=612x612&w=0&k=20&c=U6dVS3FrrTF3AyFQGPognxIV6SDtjg6Bp98vHwlpEIw=" className="card-img-top" alt="doctors specializations" style={{ aspectRatio: 1, objectFit: 'cover' }} />
              <div class="card-body">
                <h5 class="card-title">View Surgeries</h5>
                <p class="card-text">Lorem ipsum dolor sit amet consectetur adipiscing elit.</p>
                <Link to='/surgeries' >View Surgeries</Link>
              </div>


            </div>
          </div>
          <div className="col">
            <div class="card"  >
              <img src="https://media.gettyimages.com/id/499581002/vector/about-us.jpg?s=612x612&w=0&k=20&c=AZZi9f71oJeDT_CZ1uSgdNvc6N7rW40A7UCfdvcFfkg=" className="card-img-top" alt="doctors specializations" style={{ aspectRatio: 1, objectFit: 'cover' }} />
              <div class="card-body">
                <h5 class="card-title">About</h5>
                <p class="card-text">Lorem ipsum dolor sit amet consectetur adipiscing elit. </p>
                <Link to='/about' >About</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default HomeView
