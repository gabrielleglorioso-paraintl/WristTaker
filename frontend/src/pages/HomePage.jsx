import '../App.css'

function HomePage({ onViewProducts }) {
  return (
    <main className="home-page">
      <h1>WristTaker</h1>
      <p>Enjoy the selection of wristwatches.</p>
      <button className="primary-button" type="button" onClick={onViewProducts}>
        Browse watches
      </button>
    </main>
  )
}

export default HomePage
