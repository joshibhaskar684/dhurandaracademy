import React from 'react';
import Link from 'next/link';
import { PrismaClient } from '@prisma/client';
import styles from '../Admin.module.css';

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export default async function AdminEnrollments({ searchParams }) {
  // In Next.js 15+, searchParams is a promise
  const resolvedParams = await searchParams;
  
  const page = Number(resolvedParams?.page) || 1;
  const take = 10;
  const skip = (page - 1) * take;

  // Fetch paginated enrollments, ordered by latest
  const [enrollments, totalCount] = await Promise.all([
    prisma.enrollment.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    }),
    prisma.enrollment.count(),
  ]);

  const totalPages = Math.ceil(totalCount / take);

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.pageTitle} style={{ marginBottom: '24px' }}>All Enrollments</h1>
      
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <div className={styles.tableTitle}>Enrollment Requests ({totalCount})</div>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Program</th>
              <th>Class</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.length > 0 ? (
              enrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td>
                    <div style={{ fontWeight: 500, color: '#0f172a' }}>{enrollment.name}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.875rem', color: '#334155' }}>{enrollment.email}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{enrollment.phone}</div>
                  </td>
                  <td>{enrollment.program}</td>
                  <td>{enrollment.studentClass} {enrollment.mainstream ? `(${enrollment.mainstream})` : ''}</td>
                  <td>{new Date(enrollment.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '32px' }}>
                  No enrollments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <div className={styles.paginationInfo}>
              Showing {skip + 1} to {Math.min(skip + take, totalCount)} of {totalCount} results
            </div>
            <div className={styles.paginationControls}>
              {page > 1 ? (
                <Link href={`/admin/enrollments?page=${page - 1}`} className={styles.pageBtn}>
                  Previous
                </Link>
              ) : (
                <span className={`${styles.pageBtn} ${styles.disabled}`}>Previous</span>
              )}
              
              {page < totalPages ? (
                <Link href={`/admin/enrollments?page=${page + 1}`} className={styles.pageBtn}>
                  Next
                </Link>
              ) : (
                <span className={`${styles.pageBtn} ${styles.disabled}`}>Next</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
