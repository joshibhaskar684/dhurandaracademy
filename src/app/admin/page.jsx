import React from 'react';
import { PrismaClient } from '@prisma/client';
import styles from './Admin.module.css';

const prisma = new PrismaClient();

// Prevent static generation, always fetch live data
export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  // Fetch summary data
  const totalEnrollments = await prisma.enrollment.count();
  const recentEnrollments = await prisma.enrollment.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  return (
    <div className={styles.pageContainer}>
      
      {/* STATS GRID */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span>Total Enrollments</span>
            <div className={styles.statIcon}>
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </div>
          </div>
          <div className={styles.statValue}>{totalEnrollments}</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span>Active Programs</span>
            <div className={styles.statIcon}>
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
            </div>
          </div>
          <div className={styles.statValue}>4</div>
        </div>
      </div>

      {/* RECENT APPLICATIONS TABLE */}
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <div className={styles.tableTitle}>Recent Applications</div>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Program</th>
              <th>Class</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentEnrollments.length > 0 ? (
              recentEnrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td>
                    <div style={{ fontWeight: 500, color: '#0f172a' }}>{enrollment.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{enrollment.email || enrollment.phone}</div>
                  </td>
                  <td>{enrollment.program}</td>
                  <td>{enrollment.studentClass} {enrollment.mainstream ? `(${enrollment.mainstream})` : ''}</td>
                  <td>{new Date(enrollment.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '32px' }}>
                  No enrollments yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
