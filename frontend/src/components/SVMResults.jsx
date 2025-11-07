/**
 * SVMResults Component
 * Displays SVM training results including hyperplane, support vectors, and metrics
 */

import React from 'react';

const SVMResults = ({ data, title }) => {
  if (!data) return null;

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>{title}</h3>

      {/* Performance Metrics */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>📈 Performance Metrics</h4>
        <div style={styles.metricsGrid}>
          <div style={styles.metricCard}>
            <div style={styles.metricLabel}>Accuracy</div>
            <div style={styles.metricValue}>
              {(data.accuracy * 100).toFixed(2)}%
            </div>
          </div>
          <div style={styles.metricCard}>
            <div style={styles.metricLabel}>Support Vectors</div>
            <div style={styles.metricValue}>{data.n_support_vectors}</div>
          </div>
          {data.margin && (
            <div style={styles.metricCard}>
              <div style={styles.metricLabel}>Margin Width</div>
              <div style={styles.metricValue}>{data.margin.toFixed(4)}</div>
            </div>
          )}
          {data.training_time_ms !== undefined && (
            <div style={styles.metricCard}>
              <div style={styles.metricLabel}>Training Time</div>
              <div style={styles.metricValue}>
                {data.training_time_ms.toFixed(2)} ms
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hyperplane Information */}
      {data.hyperplane && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>✈️ Hyperplane (Decision Boundary)</h4>
          <div style={styles.hyperplaneBox}>
            <div style={styles.equation}>
              <strong>Equation:</strong> {data.hyperplane.equation}
            </div>
            <div style={styles.parametersGrid}>
              <div style={styles.paramItem}>
                <span style={styles.paramLabel}>Weights (w):</span>
                <span style={styles.paramValue}>
                  [{data.hyperplane.weights.map(w => w.toFixed(4)).join(', ')}]
                </span>
              </div>
              <div style={styles.paramItem}>
                <span style={styles.paramLabel}>Bias (b):</span>
                <span style={styles.paramValue}>
                  {data.hyperplane.bias.toFixed(4)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Margin Boundaries */}
      {data.margin_boundaries && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>📏 Margin Boundaries</h4>
          <div style={styles.marginGrid}>
            <div style={styles.marginBox}>
              <div style={styles.marginTitle}>Upper Boundary</div>
              <div style={styles.marginInfo}>
                w·x + b = {data.margin_boundaries.upper.bias.toFixed(4)}
              </div>
            </div>
            <div style={styles.marginBox}>
              <div style={styles.marginTitle}>Lower Boundary</div>
              <div style={styles.marginInfo}>
                w·x + b = {data.margin_boundaries.lower.bias.toFixed(4)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Support Vectors */}
      {data.support_vectors && data.support_vectors.length > 0 && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>
            🎯 Support Vectors ({data.support_vectors.length} points)
          </h4>
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>X</th>
                  <th style={styles.th}>Y</th>
                  {data.support_vectors[0].z !== undefined && (
                    <th style={styles.th}>Z</th>
                  )}
                  <th style={styles.th}>Label</th>
                  {data.support_vectors[0].alpha !== undefined && (
                    <th style={styles.th}>Alpha (α)</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {data.support_vectors.slice(0, 10).map((sv) => (
                  <tr key={sv.id} style={styles.tr}>
                    <td style={styles.td}>{sv.id}</td>
                    <td style={styles.td}>{sv.x.toFixed(3)}</td>
                    <td style={styles.td}>{sv.y.toFixed(3)}</td>
                    {sv.z !== undefined && (
                      <td style={styles.td}>{sv.z.toFixed(3)}</td>
                    )}
                    <td style={styles.td}>
                      <span style={{
                        ...styles.classBadge,
                        backgroundColor: sv.label === 0 ? '#3b82f6' : '#ef4444'
                      }}>
                        {sv.label}
                      </span>
                    </td>
                    {sv.alpha !== undefined && (
                      <td style={styles.td}>{sv.alpha.toFixed(4)}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.support_vectors.length > 10 && (
            <p style={styles.moreInfo}>
              ... and {data.support_vectors.length - 10} more support vectors
            </p>
          )}
        </div>
      )}

      {/* Experiment ID */}
      {data.experiment_id && (
        <div style={styles.experimentInfo}>
          <span style={styles.experimentLabel}>Experiment ID:</span>
          <span style={styles.experimentValue}>{data.experiment_id}</span>
        </div>
      )}

      {/* Raw JSON Section */}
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
    borderBottom: '2px solid #10b981',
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
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px',
  },
  metricCard: {
    backgroundColor: '#0f172a',
    padding: '15px',
    borderRadius: '8px',
    textAlign: 'center',
    border: '2px solid #334155',
  },
  metricLabel: {
    color: '#94a3b8',
    fontSize: '0.875rem',
    marginBottom: '8px',
  },
  metricValue: {
    color: '#10b981',
    fontSize: '1.5rem',
    fontWeight: '700',
  },
  hyperplaneBox: {
    backgroundColor: '#0f172a',
    padding: '15px',
    borderRadius: '8px',
    border: '2px solid #8b5cf6',
  },
  equation: {
    color: '#f1f5f9',
    fontSize: '1.125rem',
    marginBottom: '15px',
    fontFamily: 'monospace',
  },
  parametersGrid: {
    display: 'grid',
    gap: '10px',
  },
  paramItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paramLabel: {
    color: '#94a3b8',
    fontWeight: '500',
  },
  paramValue: {
    color: '#e2e8f0',
    fontFamily: 'monospace',
  },
  marginGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '10px',
  },
  marginBox: {
    backgroundColor: '#0f172a',
    padding: '15px',
    borderRadius: '8px',
    border: '2px solid #f59e0b',
  },
  marginTitle: {
    color: '#f59e0b',
    fontWeight: '600',
    marginBottom: '8px',
  },
  marginInfo: {
    color: '#e2e8f0',
    fontFamily: 'monospace',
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
  experimentInfo: {
    backgroundColor: '#0f172a',
    padding: '10px 15px',
    borderRadius: '4px',
    marginTop: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  experimentLabel: {
    color: '#94a3b8',
  },
  experimentValue: {
    color: '#60a5fa',
    fontWeight: '600',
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

export default SVMResults;
