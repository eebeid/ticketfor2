export default function Footer() {
    return (
        <footer style={{ background: 'var(--primary-color)', color: 'white', padding: '40px 0', marginTop: 'auto' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
                <div>
                    <h4 style={{ marginBottom: '16px', color: 'white' }}>TravelFor2</h4>
                    <p>Connecting travelers for safe, shared adventures.</p>
                </div>
                <div>
                    <h5 style={{ marginBottom: '16px', fontSize: '1.1rem', color: '#e9d8a6' }}>Links</h5>
                    <ul style={{ listStyle: 'none' }}>
                        <li style={{ marginBottom: '8px' }}><a href="/about" style={{ color: 'white' }}>About Us</a></li>
                        <li style={{ marginBottom: '8px' }}><a href="/safety" style={{ color: 'white' }}>Safety & Trust</a></li>
                        <li style={{ marginBottom: '8px' }}><a href="/contact" style={{ color: 'white' }}>Contact Support</a></li>
                    </ul>
                </div>
            </div>
            <div className="container" style={{ marginTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', fontSize: '0.9rem', textAlign: 'center' }}>
                &copy; {new Date().getFullYear()} TravelFor2. Not a dating app.
            </div>
        </footer>
    );
}
