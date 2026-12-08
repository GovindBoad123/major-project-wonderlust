
mapboxgl.accessToken = mapToken;

console.log("Coordinates:", coordinates);

if (!coordinates || coordinates.length !== 2) {
    console.log("Invalid coordinates!");
} else {

    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v12',
        center: coordinates,
        zoom: 9
    });

    map.on("load", () => {

        new mapboxgl.Marker({ color: "red" })
            .setLngLat(coordinates)
            .setPopup(
                new mapboxgl.Popup({ offset: 25 })
                    .setHTML(`<h4>${listingLocation}</h4>`)
            )
            .addTo(map);

    });
}
