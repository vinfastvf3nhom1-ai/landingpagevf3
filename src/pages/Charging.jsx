import { useState } from "react";
import { LocateFixed, MapPin, Navigation, Search, Zap } from "lucide-react";
import stations from "../data/chargingStations.json";
import "../styles/pages.css";

const filters = [
  { id: "all", label: "Tất cả trạm", query: "Trạm sạc VinFast" },
  { id: "super", label: "Siêu nhanh", query: "Trạm sạc siêu nhanh VinFast" },
  { id: "fast", label: "Sạc nhanh", query: "Trạm sạc nhanh VinFast" },
  { id: "ac", label: "Sạc thường", query: "Trạm sạc thường VinFast" },
];

const cities = [...new Set(stations.map((station) => station.city))].sort((a, b) =>
  a.localeCompare(b, "vi")
);

const getEmbedUrl = (query, zoom = 6) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;

const getDirectionsUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const typeLabels = {
  super: "Siêu nhanh",
  fast: "Sạc nhanh",
  ac: "Sạc thường",
};

function Charging() {
  const [location, setLocation] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [mapUrl, setMapUrl] = useState(getEmbedUrl("Trạm sạc VinFast Việt Nam"));
  const [activeTitle, setActiveTitle] = useState("Mạng lưới trạm sạc VinFast");
  const [activeDescription, setActiveDescription] = useState(
    "Chọn một trạm trong danh sách hoặc tìm theo địa điểm để xem trên bản đồ."
  );
  const [activeDirectionsUrl, setActiveDirectionsUrl] = useState(getDirectionsUrl("Trạm sạc VinFast Việt Nam"));
  const [selectedStation, setSelectedStation] = useState("");
  const [locationError, setLocationError] = useState("");

  const filteredStations = stations.filter((station) => {
    const matchesType = selectedType === "all" || station.type === selectedType;
    const matchesCity = selectedCity === "all" || station.city === selectedCity;
    const searchText = location.trim().toLocaleLowerCase("vi");
    const matchesSearch = !searchText ||
      `${station.name} ${station.address} ${station.city}`.toLocaleLowerCase("vi").includes(searchText);

    return matchesType && matchesCity && matchesSearch;
  });

  const updateAreaMap = (place = location, city = selectedCity, type = selectedType) => {
    const filter = filters.find((item) => item.id === type) ?? filters[0];
    const terms = [filter.query, place.trim(), city !== "all" ? city : "", "Việt Nam"]
      .filter(Boolean)
      .join(" ");
    const areaName = [place.trim(), city !== "all" ? city : ""].filter(Boolean).join(", ");

    setMapUrl(getEmbedUrl(terms, areaName ? 12 : 6));
    setActiveTitle(areaName ? `Trạm sạc VinFast tại ${areaName}` : "Mạng lưới trạm sạc VinFast toàn quốc");
    setActiveDescription(
      areaName
        ? `Kết quả Google Maps cho khu vực ${areaName}.`
        : "Bản đồ tìm kiếm trạm sạc VinFast trên toàn quốc."
    );
    setActiveDirectionsUrl(getDirectionsUrl(terms));
    setSelectedStation("");
  };

  const handleSearch = (event) => {
    event.preventDefault();
    setLocationError("");
    updateAreaMap();
  };

  const handleCityChange = (event) => {
    const city = event.target.value;
    setSelectedCity(city);
    setLocationError("");
    updateAreaMap(location, city, selectedType);
  };

  const handleTypeChange = (type) => {
    setSelectedType(type);
    setLocationError("");
    updateAreaMap(location, selectedCity, type);
  };

  const handleStationSelect = (station) => {
    setSelectedStation(station.name);
    setMapUrl(getEmbedUrl(station.query, 15));
    setActiveTitle(station.name);
    setActiveDescription(`${station.address} · ${station.power}`);
    setActiveDirectionsUrl(getDirectionsUrl(station.query));
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setLocationError("Trình duyệt này không hỗ trợ xác định vị trí.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { latitude, longitude } = coords;
        const query = `Trạm sạc VinFast gần ${latitude},${longitude}`;
        setMapUrl(getEmbedUrl(query, 14));
        setActiveTitle("Trạm sạc VinFast gần vị trí của bạn");
        setActiveDescription(`Vị trí hiện tại: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        setActiveDirectionsUrl(getDirectionsUrl(query));
        setSelectedStation("");
        setLocationError("");
      },
      () => setLocationError("Không lấy được vị trí. Hãy cho phép truy cập vị trí hoặc chọn tỉnh/thành phố."),
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  return (
    <div className="page-container">
      <section className="charging-hero">
        <span className="badge">Hạ tầng VinFast</span>
        <h1>Trạm sạc và hạ tầng</h1>
        <p>Tìm trạm sạc theo khu vực, loại trụ hoặc chọn một điểm trên danh sách.</p>
      </section>

      <section className="charging-explorer" aria-label="Tra cứu trạm sạc VinFast">
        <div className="charging-stations-panel">
          <div className="charging-filter-tabs" role="group" aria-label="Lọc theo loại trụ sạc">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={selectedType === filter.id ? "charging-filter is-active" : "charging-filter"}
                aria-pressed={selectedType === filter.id}
                onClick={() => handleTypeChange(filter.id)}
              >
                {filter.id !== "all" && <Zap size={14} />}
                {filter.label}
              </button>
            ))}
          </div>

          <div className="charging-search-card">
            <form onSubmit={handleSearch}>
              <label className="sr-only" htmlFor="charging-location">Địa điểm hoặc tên trạm</label>
              <div className="charging-input">
                <MapPin size={19} aria-hidden="true" />
                <input
                  id="charging-location"
                  type="search"
                  placeholder="Nhập tỉnh thành hoặc địa chỉ..."
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
              </div>
              <label className="sr-only" htmlFor="charging-city">Tỉnh/thành phố</label>
              <select id="charging-city" value={selectedCity} onChange={handleCityChange}>
                <option value="all">Tất cả tỉnh/thành</option>
                {cities.map((city) => <option value={city} key={city}>{city}</option>)}
              </select>
              <button type="submit" aria-label="Tìm trạm sạc">
                <Search size={17} />
                Tìm kiếm
              </button>
            </form>
            <button type="button" className="charging-locate-button" onClick={handleLocateMe}>
              <LocateFixed size={17} />
              Tìm trạm gần vị trí của tôi
            </button>
            {locationError && <p className="charging-location-error" role="alert">{locationError}</p>}
          </div>

          <div className="charging-list-heading">
            <strong>Trạm sạc tiêu biểu</strong>
            <span>{filteredStations.length} / {stations.length} trạm</span>
          </div>

          <div className="charging-station-list">
            {filteredStations.length ? filteredStations.map((station) => (
              <article
                className={selectedStation === station.name ? "charging-station-card is-selected" : "charging-station-card"}
                key={station.name}
              >
                <button type="button" className="charging-station-main" onClick={() => handleStationSelect(station)}>
                  <span className="charging-station-title">{station.name}</span>
                  <span className="charging-station-address">{station.address}</span>
                  <span className="charging-station-meta">
                    <span className={`charging-type charging-type-${station.type}`}>{typeLabels[station.type]}</span>
                    <span>{station.power}</span>
                  </span>
                </button>
                <a className="charging-directions" href={getDirectionsUrl(station.query)} target="_blank" rel="noopener noreferrer">
                  <Navigation size={15} />
                  Chỉ đường
                </a>
              </article>
            )) : (
              <p className="charging-empty-state">Không tìm thấy trạm phù hợp. Thử địa điểm hoặc bộ lọc khác.</p>
            )}
          </div>
        </div>

        <div className="charging-map-panel">
          <div className="charging-map-heading">
            <div>
              <span className="charging-live-indicator" />
              <strong>Google Maps</strong>
            </div>
            <span>Bản đồ tương tác</span>
          </div>
          <div className="charging-map">
            <iframe
              title="Bản đồ Google Maps tìm trạm sạc VinFast"
              src={mapUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="charging-map-footer">
            <div>
              <strong>{activeTitle}</strong>
              <span>{activeDescription}</span>
            </div>
            <a href={activeDirectionsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation size={16} />
              Mở chỉ đường
            </a>
          </div>
          <p className="charging-data-note">
            Danh sách gồm các trạm tiêu biểu từ trang VinFast GO; hãy kiểm tra Google Maps để xem thông tin mới nhất.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Charging;
