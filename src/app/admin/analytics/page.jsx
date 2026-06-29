import React from 'react';
import styles from '../Admin.module.css';

export default function AdminAnalytics() {
  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.pageTitle} style={{ marginBottom: '24px' }}>Analytics</h1>
      
      <div className={styles.statCard} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📊</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#0f172a', marginBottom: '8px' }}>Coming Soon</h2>
          <p style={{ color: '#64748b' }}>Advanced enrollment analytics and charts will be available here soon.</p>
        </div>
      </div>
    </div>
  );
}
