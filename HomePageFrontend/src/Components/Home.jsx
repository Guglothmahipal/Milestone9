import React, { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Navbar';
import "../style.css";

function Home() {
  useEffect(() => {
    if (L.DomUtil.get("map") !== null) {
      L.DomUtil.get("map")._leaflet_id = null;
    }

    navigator.geolocation.getCurrentPosition((position) => {
      const userCoords = [position.coords.latitude, position.coords.longitude];

      const map = L.map("map", {
        center: userCoords,
        zoom: 17,
        zoomControl: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        touchZoom: false,
      });

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
          subdomains: "abcd",
          maxZoom: 20,
        }
      ).addTo(map);

      const userIcon = L.icon({
        iconUrl: "/images/girl1.png",
        iconSize: [92, 92],
        iconAnchor: [16, 32],
        popupAnchor: [0, 0],
      });

      L.marker(userCoords, { icon: userIcon })
        .addTo(map)
        .bindPopup("Hello ");

      setTimeout(() => {
        map.invalidateSize();
      }, 0);

      const shops = [
        { name: "Grocery", coords: [userCoords[0] + 0.001, userCoords[1] + 0.001] },
        { name: "Medical Shop", coords: [userCoords[0] - 0.0012, userCoords[1] + 0.0011] },
        { name: "Mehfil", coords: [userCoords[0] + 0.0007, userCoords[1] - 0.0015] },
      ];

      shops.forEach((shop, i) => {
        setTimeout(() => {
          const marker = L.marker(shop.coords)
            .addTo(map)
            .bindTooltip(shop.name, {
              permanent: true,
              direction: "top",
              offset: [0, -10],
              className: "shop-tooltip",
            });

          const popup = L.popup({
            autoClose: false,
            closeOnClick: false,
          })
            .setContent(`<b>${shop.name}</b><br>Welcome!`)
            .setLatLng(shop.coords)
            .openOn(map);

          marker.bindPopup(popup).openPopup();
        }, i * 800);
      });
    });
  }, []);

  return (
    <>
      <Navbar />

      {/* ----------------------------- Homepage Section ----------------------------- */}
      <section className="homepage">
        <div className="left-content">
          <h1>Discover Shops Around You</h1>
          <p>Helping you find local gems in unfamiliar places.</p>
          <p>Locate. Connect. Shop Smart.</p>
          <p>Find your nearest-</p>

          <h1 className="content">
            <ol>
              <li><span>MEDICAL SHOPS</span></li>
              <li><span>KIRANA STORES</span></li>
              <li><span>CLOTHING SHOPS</span></li>
              <li><span>MECHANIC SHOPS</span></li>
              <li><span>FURNITURE VENDORS</span></li>
              <li><span>MEDICAL SHOPS</span></li>
            </ol>
          </h1>
        </div>

        <div className="right-content">
          <div className="map-wrapper">
            <div id="map"></div>
          </div>
        </div>
      </section>

      {/* ----------------------------- Service Section ----------------------------- */}
      <section className="homepage-service">
        <h3>Service</h3>
     <div className="card" style={{ width: '18rem' }}>
      <img src="/images/example.jpg" className="card-img-top" alt="Img-Example" />
      <div className="card-body">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">Some quick example text.</p>
        <button className="btn btn-primary">Go somewhere</button>
      </div>
    </div>

      </section>

      {/* ----------------------------- Future Sections ----------------------------- */}
      {/* Example:
      <section className="homepage-about">
        <h3>About Us</h3>
        <p>Some content here...</p>
      </section>
      */}
    </>
  );
}

export default Home;
