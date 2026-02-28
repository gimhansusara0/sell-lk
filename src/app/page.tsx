"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={styles.body}>

      {/* ── Slide-out nav drawer ── */}
      <div
        className={`${styles.navOverlay} ${menuOpen ? styles.navOverlayVisible : ""}`}
        onClick={() => setMenuOpen(false)}
      />
      <nav className={`${styles.navDrawer} ${menuOpen ? styles.navDrawerOpen : ""}`}>
        <button className={styles.drawerClose} onClick={() => setMenuOpen(false)} aria-label="Close menu">✕</button>
        <div className={styles.drawerLogo}>Sell.lk</div>
        <a href="#" className={styles.drawerLink}>Home</a>
        <a href="#" className={styles.drawerLink}>About</a>
        <a href="#" className={styles.drawerAuthPill}>Login / Sign Up</a>
      </nav>

      {/* ── Desktop navbar ── */}
      <header className={styles.navbar}>
        {/* Mobile: hamburger left */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span /><span /><span />
        </button>

        {/* Desktop links left */}
        <div className={styles.navLinks}>
          <a href="#" className={styles.navLink}>Home</a>
          <a href="#" className={styles.navLink}>About</a>
        </div>

        <div className={styles.navLogo}>Sell.lk</div>

        <div className={styles.navActions}>
          <a href="#" className={styles.authPill}>Login / Sign Up</a>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <div className={styles.heroSection}>

        {/* Headline — above the card */}
        <div className={styles.headlineRow}>
          <div className={styles.headlineLeft}>
            <span className={styles.thinWord}>Start</span>
            <span className={styles.boldWord}>SELLING</span>
          </div>
          <div className={styles.headlineRight}>
            <span className={styles.thinWord}>It&apos;s</span>
            <span className={styles.boldWord}>FREE</span>
          </div>
        </div>

        {/* Main Card */}
        <div className={styles.mainCard}>

          <div className={styles.blob1} />
          {/* Spacer pushes content to bottom on mobile */}
          <div className={styles.cardSpacer} />
          <div className={styles.blob2} />

          {/* Hero image */}
          <div className={styles.heroImageWrap}>
            <Image
              src="/images/home/hero/hero-image.png"
              alt="Hero Image"
              width={600}
              height={1000}
              quality={100}
              priority
              className={styles.heroImage}
            />
          </div>

          {/* Mobile: frosted overlay so text is readable over image */}
          <div className={styles.mobileOverlay} />

          {/* Left content */}
          <div className={styles.cardLeft}>
            <p className={styles.tagLabel}>Built for Sri Lanka</p>
            <h1 className={styles.cardTitle}>
              Open Your<br />
              Online Store<br />
              in 60 seconds.
            </h1>
            <p className={styles.cardSub}>
              No coding. No startup fees.<br />
              Just list your products and start selling.
            </p>
            <button className={styles.pillButton}>
              <span>Open My Store</span>
              <span className={styles.arrowCircle} aria-hidden="true">→</span>
            </button>
          </div>

          {/* Right content */}
          <div className={styles.cardRight}>
            <div className={styles.specRow}>
              <div className={styles.specCard}>
                <Image src="/icons/coin.svg" alt="coin" width={28} height={28} />
                <p>Cash on<br />Delivery<span className={styles.dot}>.</span></p>
              </div>
              <div className={styles.specCard}>
                <Image src="/icons/store.svg" alt="store" width={28} height={28} />
                <p>Free<br />To Start<span className={styles.dot}>.</span></p>
              </div>
              <div className={styles.specCard}>
                <Image src="/icons/check.svg" alt="check" width={28} height={28} />
                <p>Mobile<br />Friendly<span className={styles.dot}>.</span></p>
              </div>
            </div>

            <div className={styles.demoCard}>
              <p className={styles.demoLabel}>Preview Live Store</p>
              <div className={styles.demoPlaceholder} />
              <p className={styles.demoSub}>See what your store could look like.</p>
              <div className={styles.demoFooter}>
                <span className={styles.demoIconWrap}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </span>
                <span className={styles.demoPrice}>Preview →</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}