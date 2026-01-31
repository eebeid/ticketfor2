import { getUsers } from '@/data/mock';
import { updateProfileAction } from '../../actions';

export default function EditProfilePage() {
    const users = getUsers();
    const user = users[0];

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '40px 16px' }}>
            <h1 style={{ marginBottom: '32px' }}>Edit Profile</h1>
            <form action={updateProfileAction} className="card" style={{ padding: '40px' }}>
                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Name</label>
                    <input
                        type="text"
                        name="name"
                        defaultValue={user.name}
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                        required
                    />
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Location</label>
                    <input
                        type="text"
                        name="location"
                        defaultValue={user.location}
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                        required
                    />
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Age</label>
                    <input
                        type="number"
                        name="age"
                        defaultValue={user.age}
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                        required
                    />
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Bio</label>
                    <textarea
                        name="bio"
                        defaultValue={user.bio}
                        rows={4}
                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', fontFamily: 'inherit' }}
                        required
                    />
                </div>

                <div style={{ marginBottom: '32px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Travel Style</label>
                    <select name="travelStyle" defaultValue={user.travelStyle} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}>
                        <option>Relaxed</option>
                        <option>Moderate</option>
                        <option>Active</option>
                        <option>Cultural</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-primary btn-large" style={{ width: '100%' }}>Save Profile</button>
            </form>
        </div>
    );
}
