import { getTrips, getUsers } from '@/data/mock'
import TripCard from '@/components/TripCard'
import Link from 'next/link'
import SearchFilters from '@/components/SearchFilters'

export const metadata = {
    title: 'Browse Trips | TravelFor2',
}

export default function TripsPage({ searchParams }: { searchParams: { destination?: string, style?: string, region?: string, budget?: string, pace?: string } }) {
    let trips = getTrips();
    const users = getUsers();

    // Filter trips
    if (searchParams.destination) {
        const dest = searchParams.destination.toLowerCase();
        trips = trips.filter((t: any) => t.destination.toLowerCase().includes(dest));
    }

    if (searchParams.region) {
        trips = trips.filter((t: any) => t.region === searchParams.region);
    }

    if (searchParams.style && searchParams.style !== 'Any Style') {
        trips = trips.filter((t: any) => {
            if (Array.isArray(t.type)) {
                return t.type.includes(searchParams.style);
            }
            return t.type === searchParams.style
        });
    }

    if (searchParams.budget) {
        trips = trips.filter((t: any) => t.budget.startsWith(searchParams.budget));
    }

    if (searchParams.pace) {
        trips = trips.filter((t: any) => t.pace === searchParams.pace);
    }

    return (
        <div className="container" style={{ padding: '40px 16px' }}>
            <h1 style={{ marginBottom: '32px' }}>Find Your Next Journey</h1>

            <SearchFilters />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '32px' }}>
                {trips.length > 0 ? (
                    trips.map((trip: any) => {
                        const creator = users.find((u: any) => u.id === trip.creatorId)
                        return (
                            <Link key={trip.id} href={`/trips/${trip.id}`} style={{ display: 'block', height: '100%' }}>
                                <TripCard trip={trip} creator={creator} />
                            </Link>
                        )
                    })
                ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: '#666' }}>
                        <h3>No trips found matching your criteria.</h3>
                        <p>Try adjusting your filters or browse all trips.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
