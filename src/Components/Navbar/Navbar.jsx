function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger px-4">
      <a className="navbar-brand fw-bold" href="#">NoBroker</a>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><a className="nav-link" href="#" >Buy</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Rent</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Login </a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar