import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Sidebar intentionally hidden on this page to focus on Parent-to-Be details

const ParentToBe = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/marefiya/api/sync/parent-to-be');
      const data = await res.json();
      if (data.success) setRecords(data.data);
      else setError(data.message || 'Failed to load');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
    const id = setInterval(fetchRecords, 10000); // poll for updates
    return () => clearInterval(id);
  }, []);

  const formatLabel = (key) =>
    String(key)
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());

  const renderDetailValue = (value) => {
    if (value === null || value === undefined) {
      return <span className="text-gray-500">N/A</span>;
    }
    if (Array.isArray(value)) {
      if (value.length === 0) return <span className="text-gray-500">None</span>;
      return value.join(', ');
    }
    if (typeof value === 'object') {
      return renderDetailObject(value);
    }
    return String(value);
  };

  const renderDetailObject = (obj) => (
    <div className="ml-4 space-y-2">
      {Object.entries(obj).map(([key, value]) => (
        <div key={key} className="grid grid-cols-[150px_minmax(0,1fr)] gap-2">
          <div className="font-semibold text-sm text-gray-700">{formatLabel(key)}:</div>
          <div className="text-sm text-gray-800">{renderDetailValue(value)}</div>
        </div>
      ))}
    </div>
  );

  const renderDetailSection = (label, obj) => (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="font-semibold text-base text-slate-900 mb-3">{formatLabel(label)}</div>
      {renderDetailObject(obj)}
    </div>
  );

  const renderDetails = (details) => (
    <div className="space-y-4">
      {Object.entries(details).map(([key, value]) => {
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          return <React.Fragment key={key}>{renderDetailSection(key, value)}</React.Fragment>;
        }
        return (
          <div key={key} className="grid grid-cols-[150px_minmax(0,1fr)] gap-2">
            <div className="font-semibold text-sm text-gray-700">{formatLabel(key)}:</div>
            <div className="text-sm text-gray-800">{renderDetailValue(value)}</div>
          </div>
        );
      })}
    </div>
  );

  const handleCreateParentClick = (record) => {
    if (record.profileExists === true || record.canCreateParent === false) {
      return;
    }
    navigate('/Parent_profile/Create_parent', {
      state: {
        parentToBeId: record.parentToBeId,
        parentToBe: record,
      },
    });
  };

  return (
    <div className="w-full">
      <div className="p-6 w-full">
        <h1 className="text-2xl font-semibold mb-4">Parent-to-Be Submissions (from Mobile App)</h1>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}

        <div className="grid grid-cols-1 gap-4">
          {records.map((r) => {
            const disabled = r.profileExists === true || r.canCreateParent === false;
            return (
            <div key={r.parentToBeId} className="p-4 border rounded">
              <h2 className="font-bold">{r.parentName || `${r.firstName || ''} ${r.lastName || ''}`.trim()}</h2>
              <p>{r.email} • {r.phone}</p>
              <p className="text-sm mt-2">
                Status: {r.status} • Synced: {r.syncedToConvex ? 'yes' : 'no'}
                {disabled && (
                  <span className="ml-2 text-xs text-gray-500">
                    (profile already created)
                  </span>
                )}
              </p>
              <button
                type="button"
                onClick={() => handleCreateParentClick(r)}
                disabled={disabled}
                className={`mt-3 inline-flex items-center px-3 py-1.5 rounded text-sm font-medium ${
                  disabled
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Create Parent
              </button>
              <details className="mt-2">
                <summary className="cursor-pointer text-blue-600">View details & files</summary>
                <div className="mt-3 space-y-4">
                  {r.details ? renderDetails(r.details) : <p className="text-gray-500">No details available.</p>}

                  <div className="space-y-4">
                    {(r.files || []).map((f, idx) => (
                      <div key={idx} className="mt-2">
                        <p className="font-medium">{f.filename} ({f.mimeType})</p>
                        {f.mimeType?.startsWith('image/') ? (
                          <img src={`data:${f.mimeType};base64,${f.contentBase64}`} alt={f.filename} className="max-w-xs mt-2" />
                        ) : (
                          <a href={`data:${f.mimeType};base64,${f.contentBase64}`} target="_blank" rel="noreferrer" className="text-blue-600">Open file</a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            </div>
          )})}
        </div>
      </div>
    </div>
  );
};

export default ParentToBe;
