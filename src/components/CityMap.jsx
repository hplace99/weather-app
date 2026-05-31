function CityMap({ lat, lon, city }) {
  return (
    <section className="map-card">
      <h2>Map of {city}</h2>

      <iframe
        title={`Map of ${city}`}
        src={`https://www.google.com/maps?q=${lat},${lon}&z=10&output=embed`}
        width="100%"
        height="300"
        loading="lazy"
      ></iframe>
    </section>
  );
}

export default CityMap;