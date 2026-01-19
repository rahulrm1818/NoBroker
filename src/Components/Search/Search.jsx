function Search() {
  return (
    <div className="bg-light p-5 text-center">
      <h1 className="fw-bold">Find Your Perfect Home</h1>
      <p>No Brokerage | Direct Owner Properties</p>

      <div className="d-flex justify-content-center mt-3">
        <input
          type="text"
          className="form-control w-50"
          placeholder="Search city or locality"
        />
        <button className="btn btn-danger ms-2">Search</button>
      </div>
    </div>
  )
}

export default Search