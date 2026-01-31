import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className={styles.hero}>
        <Image
          src="/images/hero.png"
          alt="Seniors traveling together"
          fill
          className={styles.heroImage}
          priority
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Travel is Better Together</h1>
          <p className={styles.subtitle}>
            Connect with compatible travel companions for safe, shared journeys.
            No swiping, just meaningful connections.
          </p>
          <Link href="/trips" className="btn btn-primary btn-large" style={{ background: '#ee9b00', color: '#1b1b1b' }}>
            Find a Companion
          </Link>
        </div>
      </section>

      {/* Value Prop */}
      <section className={`${styles.section} ${styles.bgWhite}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Choose TravelFor2?</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <span className={styles.featureIcon}>🛡️</span>
              <h3 className={styles.featureTitle}>Safety & Trust</h3>
              <p>Verified profiles and optional ID checks ensure a secure community of travelers.</p>
            </div>
            <div className={styles.featureCard}>
              <span className={styles.featureIcon}>📍</span>
              <h3 className={styles.featureTitle}>Trip-First Matching</h3>
              <p>Connect based on destination and travel style, not random profiles. It's about the journey.</p>
            </div>
            <div className={styles.featureCard}>
              <span className={styles.featureIcon}>✨</span>
              <h3 className={styles.featureTitle}>Dignity & Respect</h3>
              <p>A community designed for meaningful companionship, strictly distinct from dating platforms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works / CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Ready to Plan Your Next Adventure?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '32px', opacity: 0.9 }}>
            Join thousands of travelers exploring the world together.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/signup" className="btn" style={{ background: 'white', color: 'var(--primary-color)' }}>
              Join for Free
            </Link>
            <Link href="/about" className="btn" style={{ border: '2px solid white', color: 'white' }}>
              Learn How it Works
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
