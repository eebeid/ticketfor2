import Link from 'next/link';
import Image from 'next/image';
import { getUsers, getUserTrips } from '@/data/mock';

function addToGoogleCalendarUrl(trip: any) {
    // Simple parsing of "Oct 10 - Oct 20, 2026"
    // This is a naive implementation for the demo
    const dates = trip.dates.split(' - ');
    if (dates.length !== 2) return '#';

    // Attempt to convert to YYYYMMDD format
    const start = new Date(dates[0] + ', ' + dates[1].split(', ')[1]).toISOString().replace(/-|:|\.\d\d\d/g, "").slice(0, 15) + 'Z';
    const end = new Date(dates[1]).toISOString().replace(/-|:|\.\d\d\d/g, "").slice(0, 15) + 'Z';

    const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: `Trip to ${trip.destination}`,
        dates: `${start}/${end}`,
        details: `Trip ID: ${trip.id}\n${trip.description}`,
        location: trip.destination
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function ProfilePage() {
    // Mock logged in user as the first user
    const users = getUsers();
    const user = users[0];
    const myTrips = getUserTrips(user.id);

    return (
        <div className="container" style={{ padding: '40px 16px', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '32px' }}>My Profile</h1>
            <div className="card" style={{ display: 'flex', gap: '32px', alignItems: 'flex-start', marginBottom: '40px' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', color: '#aaa', flexShrink: 0 }}>
                    {user.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h2 style={{ margin: 0 }}>{user.name}</h2>
                        <Link href="/profile/edit" className="btn btn-secondary">Edit Profile</Link>
                    </div>
                    <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '8px' }}>📍 {user.location}</p>
                    <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '16px' }}>🎂 {user.age} Years Old</p>

                    <div style={{ marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '1.1rem', color: '#333' }}>About Me</h3>
                        <p style={{ lineHeight: 1.6 }}>{user.bio}</p>
                    </div>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ background: '#f5f5f5', padding: '8px 16px', borderRadius: '8px' }}>
                            <strong>Travel Style:</strong> {user.travelStyle}
                        </div>
                        <div style={{ background: '#e0f2f1', padding: '8px 16px', borderRadius: '8px', color: '#00695c' }}>
                            {user.verified ? 'Verified Identity' : 'Unverified'}
                        </div>
                    </div>
                </div>
            </div>

            <h2 style={{ marginBottom: '24px' }}>My Upcoming Trips</h2>
            {myTrips.length === 0 ? (
                <div className="card" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                    <p style={{ fontSize: '1.2rem', marginBottom: '16px' }}>You haven't joined any trips yet.</p>
                    <Link href="/trips" className="btn btn-primary">Browse Trips</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '24px' }}>
                    {myTrips.map((trip: any) => (
                        <div key={trip.id} className="card" style={{ display: 'flex', gap: '24px', padding: '24px' }}>
                            <div style={{ width: '120px', height: '120px', position: 'relative', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                                <Image src={trip.imageUrl} alt={trip.destination} fill style={{ objectFit: 'cover' }} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <h3 style={{ margin: '0 0 8px 0' }}>{trip.destination}</h3>
                                    <span style={{ background: '#e1f5fe', color: '#0288d1', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 600 }}>Confirmed</span>
                                </div>
                                <p style={{ color: '#666', marginBottom: '16px' }}>📅 {trip.dates}</p>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Link href={`/trips/${trip.id}`} className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>View Details</Link>
                                    <a
                                        href={addToGoogleCalendarUrl(trip)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                        style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', color: '#333', border: '1px solid #ddd' }}
                                    >
                                        <span>📅</span> Add to Calendar
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
