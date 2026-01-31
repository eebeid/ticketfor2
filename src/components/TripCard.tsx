import Image from 'next/image';
import Link from 'next/link';
import styles from './TripCard.module.css';

interface TripProps {
    id: string;
    destination: string;
    dates: string;
    imageUrl: string;
    type: string;
    creatorId: string;
}

// In a real app we would pass the creator object or fetch it.
// Here we might just pass a creatorName for display if we have it, or fetch from mock.
// I'll accept a simplified prop set.

export default function TripCard({ trip, creator }: { trip: any, creator: any }) {
    return (
        <div className={`card ${styles.card}`}>
            <div className={styles.imageWrapper}>
                <Image src={trip.imageUrl} alt={trip.destination} fill className={styles.image} />
            </div>
            <div className={styles.content}>
                <div style={{ marginBottom: '8px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {Array.isArray(trip.type) ? (
                        trip.type.map((t: string) => (
                            <span key={t} className={styles.badge}>{t}</span>
                        ))
                    ) : (
                        <span className={styles.badge}>{trip.type}</span>
                    )}
                    <span className={styles.badge} style={{ background: '#fff3e0', color: '#e65100' }}>{trip.pace} Pace</span>
                </div>
                <h3 className={styles.destination}>{trip.destination}</h3>
                <p className={styles.dates}>📅 {trip.dates}</p>

                <div className={styles.creatorSection}>
                    <div className={styles.avatar}>
                        {creator.name[0]}
                    </div>
                    <div className={styles.creatorInfo}>
                        <div className={styles.creatorName}>
                            {creator.name} {creator.verified && <span style={{ color: '#2a9d8f' }} title="Verified">✓</span>}
                        </div>
                        <div className={styles.creatorAge}>{creator.age} • {creator.location}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
