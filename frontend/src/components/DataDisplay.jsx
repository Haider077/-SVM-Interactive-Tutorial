/**
 * DataDisplay Component
 * Displays dataset points in a formatted, readable way
 */

import React from 'react';

const DataDisplay = ({ data, title }) => {
  if (!data) return null;

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>{title}</h3>
      
      {/* Metadata Section */}
      {data.metadata && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>📊 Dataset Metadata</h4>
          <div style={styles.metadataGrid}>
            <div style={styles.metadataItem}>
              <span style={styles.label}>Step:</span>
              <span style={styles.value}>{data.metadata.step}</span>
            </div>
            <div style={styles.metadataItem}>
              <span style={styles.label}>Type:</span>
              <span style={styles.value}>{data.metadata.dataset_type}</span>
            </div>
            <div style={styles.metadataItem}>
              <span style={styles.label}>Samples:</span>
              <span style={styles.value}>{data.metadata.n_samples}</span>
            </div>
            <div style={styles.metadataItem}>
              <span style={styles.label}>Features:</span>
              <span style={styles.value}>{data.metadata.n_features}</span>
            </div>
            <div style={styles.metadataItem}>
              <span style={styles.label}>Classes:</span>
              <span style={styles.value}>{data.metadata.n_classes}</span>
            </div>
          </div>
        </div>
      )}

      {/* Data Points Section */}
      {data.points && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>📍 Data Points (showing first 10)</h4>
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>X</th>
                  <th style={styles.th}>Y</th>
                  <th style={styles.th}>Label</th>
                  <th style={styles.th}>Class</th>
                </tr>
              </thead>
              <tbody>
                {data.points.slice(0, 10).map((point) => (
                  <tr key={point.id} style={styles.tr}>
                    <td style={styles.td}>{point.id}</td>
                    <td style={styles.td}>{point.x.toFixed(3)}</td>
                    <td style={styles.td}>{point.y.toFixed(3)}</td>
                    <td style={styles.td}>{point.label}</td>
                    <td style={{...styles.td, ...styles.classCell}}>
                      <span style={{
                        ...styles.classBadge,
                        backgroundColor: point.label === 0 ? '#3b82f6' : '#ef4444'
                      }}>
                        {point.label === 0 ? 'Class 0' : 'Class 1'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.points.length > 10 && (
            <p style={styles.moreInfo}>
              ... and {data.points.length - 10} more points
            </p>
          )}
        </div>
      )}

      {/* Raw JSON Section (collapsible) */}
      <details style={styles.details}>
        <summary style={styles.summary}>🔍 View Raw JSON</summary>
        <pre style={styles.json}>
          {JSON.stringify(data, null, 2)}
        </pre>
      </details>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
    color: '#e2e8f0',
    border: '1px solid #334155',
  },
  title: {
    color: '#f1f5f9',
    marginTop: 0,
    marginBottom: '20px',
    fontSize: '1.5rem',
    borderBottom: '2px solid #3b82f6',
    paddingBottom: '10px',
  },
  section: {
    marginBottom: '20px',
  },
  sectionTitle: {
    color: '#94a3b8',
    fontSize: '1rem',
    marginBottom: '10px',
  },
  metadataGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '10px',
  },
  metadataItem: {
    backgroundColor: '#0f172a',
    padding: '10px',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#94a3b8',
    fontWeight: '500',
  },
  value: {
    color: '#f1f5f9',
    fontWeight: '600',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.875rem',
  },
  th: {
    backgroundColor: '#0f172a',
    padding: '10px',
    textAlign: 'left',
    color: '#94a3b8',
    fontWeight: '600',
    borderBottom: '2px solid #334155',
  },
  tr: {
    borderBottom: '1px solid #334155',
  },
  td: {
    padding: '8px 10px',
    color: '#e2e8f0',
  },
  classCell: {
    textAlign: 'center',
  },
  classBadge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: '600',
    color: 'white',
  },
  moreInfo: {
    color: '#94a3b8',
    fontStyle: 'italic',
    marginTop: '10px',
    fontSize: '0.875rem',
  },
  details: {
    marginTop: '15px',
  },
  summary: {
    cursor: 'pointer',
    color: '#60a5fa',
    fontWeight: '600',
    padding: '10px',
    backgroundColor: '#0f172a',
    borderRadius: '4px',
  },
  json: {
    backgroundColor: '#0f172a',
    padding: '15px',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '0.75rem',
    color: '#94a3b8',
    marginTop: '10px',
  },
};

export default DataDisplay;
