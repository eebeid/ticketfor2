'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';

function SearchForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Search Mode: 'location' or 'companion'
    // We can infer default from existing params, but let's default to location
    const [searchMode, setSearchMode] = useState<'location' | 'companion'>('location');

    const [destination, setDestination] = useState(searchParams.get('destination') || '');
    const [region, setRegion] = useState(searchParams.get('region') || '');
    const [style, setStyle] = useState(searchParams.get('style') || '');
    const [budget, setBudget] = useState(searchParams.get('budget') || '');
    const [pace, setPace] = useState(searchParams.get('pace') || '');

    const handleSearch = () => {
        const params = new URLSearchParams();

        if (searchMode === 'location') {
            if (destination) params.set('destination', destination);
            if (region) params.set('region', region);
        } else {
            // Companion match filters
            if (style && style !== 'Any Style') params.set('style', style);
            if (budget) params.set('budget', budget);
            if (pace) params.set('pace', pace);
        }

        router.push(`/trips?${params.toString()}`);
    };

    return (
        <div style={{ background: 'white', borderRadius: '16px', marginBottom: '40px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #eee' }}>
                <button
                    onClick={() => setSearchMode('location')}
                    style={{
                        flex: 1,
                        padding: '16px',
                        background: searchMode === 'location' ? 'white' : '#f9f9f9',
                        border: 'none',
                        borderBottom: searchMode === 'location' ? '2px solid #000' : 'none',
                        fontWeight: 600,
                        color: searchMode === 'location' ? '#000' : '#666',
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                >
                    📍 Find by Location
                </button>
                <button
                    onClick={() => setSearchMode('companion')}
                    style={{
                        flex: 1,
                        padding: '16px',
                        background: searchMode === 'companion' ? 'white' : '#f9f9f9',
                        border: 'none',
                        borderBottom: searchMode === 'companion' ? '2px solid #000' : 'none',
                        fontWeight: 600,
                        color: searchMode === 'companion' ? '#000' : '#666',
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                >
                    🤝 Find by Companion Type
                </button>
            </div>

            <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>

                    {searchMode === 'location' && (
                        <>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Destination</label>
                                <input
                                    type="text"
                                    placeholder="Where do you want to go?"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Region</label>
                                <select
                                    value={region}
                                    onChange={(e) => setRegion(e.target.value)}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}
                                >
                                    <option value="">Any Region</option>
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
                        </>
                    )}

                    {searchMode === 'companion' && (
                        <>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Travel Style</label>
                                <select
                                    value={style}
                                    onChange={(e) => setStyle(e.target.value)}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}
                                >
                                    <option>Any Style</option>
                                    <option>Cultural</option>
                                    <option>Nature</option>
                                    <option>Relaxed</option>
                                    <option>Adventure</option>
                                    <option>Food & Wine</option>
                                    <option>City Break</option>
                                    <option>Beach</option>
                                    <option>Road Trip</option>
                                    <option>Cruise</option>
                                    <option>Volunteer</option>
                                    <option>Luxury</option>
                                    <option>Wellness</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Budget</label>
                                <select
                                    value={budget}
                                    onChange={(e) => setBudget(e.target.value)}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}
                                >
                                    <option value="">Any Budget</option>
                                    <option value="Low">Low (Under $1,000)</option>
                                    <option value="Medium">Medium ($1,000 - $2,500)</option>
                                    <option value="High">High ($2,500 - $5,000)</option>
                                    <option value="Luxury">Luxury ($5,000+)</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Pace</label>
                                <select
                                    value={pace}
                                    onChange={(e) => setPace(e.target.value)}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}
                                >
                                    <option value="">Any Pace</option>
                                    <option>Relaxed</option>
                                    <option>Moderate</option>
                                    <option>Active</option>
                                    <option>Very Active</option>
                                </select>
                            </div>
                        </>
                    )}

                    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                        <button onClick={handleSearch} className="btn btn-primary" style={{ width: '100%' }}>
                            {searchMode === 'location' ? 'Find Destinations' : 'Find Companions'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function SearchFilters() {
    return (
        <Suspense fallback={<div>Loading search...</div>}>
            <SearchForm />
        </Suspense>
    )
}
