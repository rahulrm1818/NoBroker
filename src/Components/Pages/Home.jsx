import Hero from '../Hero/Hero'
import PropertyCard from '../PropertyCard/PropertyCard'
import properties from '../data/properties'

function Home() {
  return (
    <>
      <Hero />

      <div className="container mt-5">
        <h3 className="mb-4">Available Properties</h3>
        <div className="row">
          {properties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Home