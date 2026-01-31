import { createTripAction } from '../actions';
import styles from './create-trip.module.css';


const TRIP_TYPES = [
    { id: 'Cultural', emoji: '🏛️' },
    { id: 'Nature', emoji: '🌲' },
    { id: 'Relaxed', emoji: '😌' },
    { id: 'Adventure', emoji: '🎒' },
    { id: 'Food & Wine', emoji: '🍷' },
    { id: 'City Break', emoji: '🏙️' },
    { id: 'Beach', emoji: '🏖️' },
    { id: 'Road Trip', emoji: '🚗' },
    { id: 'Cruise', emoji: '🚢' },
    { id: 'Volunteer', emoji: '🤝' },
    { id: 'Luxury', emoji: '💎' },
    { id: 'Wellness', emoji: '🧘' }
];

export default function CreateTripPage() {
    return (
        <div className="container" style={{ maxWidth: '800px', padding: '40px 16px' }}>
            <h1 style={{ marginBottom: '32px' }}>Create a New Trip</h1>
            <form action={createTripAction} className="card" style={{ padding: '40px' }}>

                {/* ... existing fields ... */}

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Destination</label>
                    <input
                        type="text"
                        name="destination"
                        placeholder="e.g. Paris, France"
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                        required
                    />
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Region</label>
                    <select
                        name="region"
                        defaultValue=""
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}
                        required
                    >
                        <option value="" disabled>Select a Region</option>
                        <option value="Africa">Africa</option>
                        <option value="Asia">Asia</option>
                        <option value="Europe">Europe</option>
                        <option value="North America">North America</option>
                        <option value="Oceania">Oceania</option>
                        <option value="South America">South America</option>
                        <option value="Middle East">Middle East</option>
                        <option value="Antarctica">Antarctica</option>
                    </select>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Dates</label>
                    <input
                        type="text"
                        name="dates"
                        placeholder="e.g. June 10 - June 20, 2026"
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                        required
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', marginBottom: '24px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Trip Type (Select all that apply)</label>
                        <div className={styles.tripTypeGrid}>
                            {TRIP_TYPES.map(type => (
                                <label key={type.id} className={styles.typeLabel}>
                                    <input type="checkbox" name="type" value={type.id} className={styles.checkbox} />
                                    <span className={styles.emoji}>{type.emoji}</span>
                                    <span className={styles.labelText}>{type.id}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Pace</label>
                        <select name="pace" defaultValue="Moderate" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}>
                            <option>Relaxed</option>
                            <option>Moderate</option>
                            <option>Active</option>
                            <option>Very Active</option>
                        </select>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Budget (per person)</label>
                        <select name="budget" defaultValue="Medium" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}>
                            <option value="Low">Low (Under $1,000)</option>
                            <option value="Medium">Medium ($1,000 - $2,500)</option>
                            <option value="High">High ($2,500 - $5,000)</option>
                            <option value="Luxury">Luxury ($5,000+)</option>
                        </select>
                    </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Trip Description</label>
                    <textarea
                        name="description"
                        rows={5}
                        placeholder="Describe your itinerary, accommodation plans, and what you want to do..."
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', fontFamily: 'inherit' }}
                        required
                    />
                </div>

                <div style={{ marginBottom: '32px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Who are you looking for?</label>
                    <textarea
                        name="seeking"
                        rows={3}
                        placeholder="Describe your ideal travel companion..."
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', fontFamily: 'inherit' }}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary btn-large" style={{ width: '100%' }}>Post Trip</button>
            </form >
        </div >
    );
}
