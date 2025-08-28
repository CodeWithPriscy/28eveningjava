import React from "react";
import { motion } from 'framer-motion';
import IncidentTable from '../components/IncidentTable';
import MapView from '../components/MapView';
import { useState, useEffect } from 'react';
const Dashboard = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await fetch('http://localhost:8096/api/incidents');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // The backend returns a simple array of objects. Map to the expected format.
        const formattedData = data.map(item => ({
          incId: item.inc_id,
          region: item.region,
          area: item.area,
          severity: item.severity,
          status: item.status,
          startTime: item.start_time
        }));
        setIncidents(formattedData);
        setLoading(false);
      } catch (e) {
        console.error("Could not fetch incidents:", e);
        setError("Could not fetch incidents. Please check the backend connection.");
        setLoading(false);
      }
    };
    fetchIncidents();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Loading incident data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600 font-semibold">
        Error: {error}
      </div>
    );
  }

  const pendingIncidents = incidents.filter(inc => inc.status !== 'completed');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8 space-y-8 bg-gray-100 min-h-screen flex flex-col"
    >
      <div className="flex-grow flex-shrink-0 h-[600px]">
        <MapView incidents={incidents} />
      </div>
      <IncidentTable incidents={pendingIncidents} />
    </motion.div>
  );
};
export default Dashboard;

// const Dashboard = () => {
//   const MOCK_INCIDENT_DATA = [
//     { incId: 'inc-001', region: 'Chennai', area: 'T.Nagar', severity: 'High', status: 'pending', startTime: '2025-08-27T10:00:00' },
//     { incId: 'inc-002', region: 'Madurai', area: 'Peraiyur', severity: 'Low', status: 'pending', startTime: '2025-08-27T10:15:00' },
//     { incId: 'inc-003', region: 'Coimbatore', area: 'Ettimadai', severity: 'High', status: 'completed', startTime: '2025-08-27T08:00:00' },
//   ];
//   const pendingIncidents = MOCK_INCIDENT_DATA.filter(inc => inc.status !== 'completed');

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="p-8 space-y-8 bg-gray-100 min-h-screen"
//     >
//       <MapView incidents={MOCK_INCIDENT_DATA} />
//       <IncidentTable incidents={pendingIncidents} />
//     </motion.div>
//   );
// };
// export default Dashboard;