import Navbar from "./components/navbar-component";
import Sidebar from "./components/sidebar-component";
import Feed from "./components/feed-component";

export default function App() {
  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>

          <div className="col-md-6">
            <Feed />
          </div>

          <div className="col-md-3">
            <div className="p-3 bg-light rounded">
              <h6>Noticias sobre a dengue</h6>

              <p className="text-muted small">
                Protótipo para análise de desinformação sobre dengue.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
