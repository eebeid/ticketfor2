import Link from 'next/link';


export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <Link href="/" className="logo">
                    TravelFor2
                </Link>
                <ul className="nav-links">
                    <li><Link href="/trips" className="nav-link">Browse Trips</Link></li>
                    <li><Link href="/create-trip" className="nav-link">Create Trip</Link></li>
                    <li><Link href="/messages" className="nav-link">Messages</Link></li>
                    <li><Link href="/profile" className="nav-link">Profile</Link></li>
                </ul>
                <div className="auth-buttons">
                    <Link href="/login" className="btn btn-secondary" style={{ padding: '8px 16px' }}>Log In</Link>
                </div>
            </div>
        </nav>
    );
}
