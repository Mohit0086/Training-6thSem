import React, { useState } from 'react';
import { data } from './data.js';
import './mystyle.css';

const CITIES = ['Bhopal', 'Indore', 'Gwalior', 'Ujjain'];
const FILTERS = ['All', ...CITIES];
const ALL_PLACES = data.flatMap((city) =>
    city.places.map((place) => ({
        ...place,
        cityName: city.cityName,
        uid: `${city.cityName}-${place.id}`,
    }))
);

const Travel = () => {
    const [selectedCity, setSelectedCity] = useState('All');

    const cityPlaces = data.find((city) => city.cityName === selectedCity)?.places || [];
    const places =
        selectedCity === 'All'
            ? ALL_PLACES
            : cityPlaces.map((place) => ({
                  ...place,
                  cityName: selectedCity,
                  uid: `${selectedCity}-${place.id}`,
              }));
    const heading = selectedCity === 'All' ? 'All Places' : selectedCity;

    return (
        <div className="travel-page">
            <section className="travel-hero">
                <h1>Travel Places</h1>
                <p>Pick a city to see places, or choose All.</p>
            </section>

            <div className="city-chips">
                {FILTERS.map((city) => {
                    const isActive = selectedCity === city;
                    return (
                        <button
                            key={city}
                            type="button"
                            className={`city-chip ${isActive ? 'active' : ''}`}
                            onClick={() => setSelectedCity(city)}
                        >
                            {city}
                        </button>
                    );
                })}
            </div>

            <div className="places-wrapper">
                <div className="places-headline">
                    <h2>{heading}</h2>
                    <span>{places.length} places</span>
                </div>
                <div className="places-grid">
                    {places.map((place) => (
                        <article className="place-card" key={place.uid}>
                            <img src={place.image} className="place-image" alt={place.placeName} />
                            <div className="place-content">
                                <h3>{place.placeName}</h3>
                                <p>{place.cityName}</p>
                            </div>
                        </article>
                    ))}
                </div>
                {places.length === 0 && (
                    <div className="empty-state">No places found for this city.</div>
                )}
            </div>
        </div>
    );
};

export default Travel;
