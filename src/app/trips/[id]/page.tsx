import { getTrip } from '@/data/mock'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { joinTripAction } from '@/app/actions';

export default function TripDetailsPage({ params }: { params: { id: string } }) {
    const trip = getTrip(params.id)

    if (!trip) {
        notFound()
    }

    const { creator } = trip

    return (
        <div>
            {/* Hero Image */}
            <div style={{ position: 'relative', height: '400px', width: '100%' }}>
                <Image src={trip.imageUrl} alt={trip.destination} fill style={{ objectFit: 'cover' }} priority />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '40px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', color: 'white' }}>
                    <div className="container">
                        <h1 style={{ fontSize: '3rem', color: 'white', marginBottom: '8px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{trip.destination}</h1>
                        <p style={{ fontSize: '1.25rem', opacity: 0.9 }}>{trip.dates}</p>
                    </div>
                </div>
            </div>

            <div className="container" style={{ padding: '40px 16px', display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '40px' }}>
                {/* Main Content */}
                <div>
                    <section style={{ marginBottom: '40px' }}>
                        <h2 style={{ fontSize: '1.8rem', borderBottom: '2px solid #eee', paddingBottom: '16px' }}>About this Trip</h2>
                        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px', flexWrap: 'wrap' }}>
                            <div style={{ background: '#f5f5f5', padding: '12px 20px', borderRadius: '8px' }}>
                                <strong>Pace:</strong> {trip.pace}
                            </div>
                            <div style={{ background: '#f5f5f5', padding: '12px 20px', borderRadius: '8px' }}>
                                <strong>Budget:</strong> {trip.budget}
                            </div>
                            <div style={{ background: '#f5f5f5', padding: '12px 20px', borderRadius: '8px' }}>
                                <strong>Type:</strong> {trip.type}
                            </div>
                        </div>
                        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '24px' }}>
                            {trip.description}
                        </p>

                        <h3 style={{ fontSize: '1.4rem' }}>Ideally Seeking</h3>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>
                            {trip.seeking}
                        </p>
                    </section>
                </div>

                {/* Sidebar / Creator */}
                <div>
                    <div className="card" style={{ padding: '32px', position: 'sticky', top: '100px' }}>
                        <h3 style={{ marginBottom: '24px' }}>Organizer</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#666' }}>
                                {creator?.name[0]}
                            </div>
                            <div>
                                <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                                    {creator?.name} <span style={{ color: '#2a9d8f' }} title="Verified Role Model">✓</span>
                                </div>
                                <div style={{ color: '#666' }}>{creator?.age} years old</div>
                                <div style={{ color: '#666' }}>{creator?.location}</div>
                            </div>
                        </div>

                        <p style={{ fontStyle: 'italic', marginBottom: '24px', color: '#555' }}>"{creator?.bio}"</p>

                        <div style={{ padding: '16px', background: '#e0f2f1', borderRadius: '8px', marginBottom: '24px', fontSize: '0.9rem', color: '#00695c' }}>
                            <strong>Identity Verified</strong><br />
                            Email Confirmed • ID Check Passed
                        </div>

                        <form action={joinTripAction}>
                            <input type="hidden" name="tripId" value={trip.id} />
                            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '16px', fontSize: '1.1rem' }}>
                                Request to Join Trip
                            </button>
                        </form>
                        <p style={{ fontSize: '0.9rem', color: '#777', textAlign: 'center' }}>
                            You can message {creator?.name.split(' ')[0]} after they approve your request.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
