function PropertyCard({ property }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow">
        <img src={'images/house1.jpg'} className="card-img-top" />
        <div className="card-body">
          <h5>{'House 1'}</h5>
          <p>{'Banglore'}</p>
          <p className="fw-bold text-danger">{'2500000'}</p>
          <button className="btn btn-outline-danger w-100">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard