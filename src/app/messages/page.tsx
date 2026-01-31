export default function MessagesPage() {
    return (
        <div className="container" style={{ padding: '40px 16px' }}>
            <h1>Messages</h1>
            <div className="card" style={{ marginTop: '20px', padding: '40px', textAlign: 'center', color: '#666' }}>
                <p style={{ fontSize: '1.2rem', marginBottom: '16px' }}>No active conversations.</p>
                <p>Messages will appear here once a trip request is approved.</p>
            </div>
        </div>
    );
}
