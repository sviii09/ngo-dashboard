    import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    } from "react-leaflet";

    function TelanganaMap() {

    return (

        <MapContainer
        center={[17.3850, 78.4867]}
        zoom={7}
        style={{
            height: "500px",
            width: "100%",
            borderRadius: "16px",
        }}
        >

        <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[16.5062, 80.6480]}>
            <Popup>
            Nagarjuna Sagar Dam <br />
            Water levels are moderate.
            </Popup>
        </Marker>

        <Marker position={[18.4386, 79.1288]}>
            <Popup>
            Karimnagar <br />
            High NGO activity reported.
            </Popup>
        </Marker>

        </MapContainer>

    );

    }

    export default TelanganaMap;