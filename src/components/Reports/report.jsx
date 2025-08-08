// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import ReportFilter from './ReportFilter';
// import ReportTable from './ReportTable';
// import ReportPagination from './ReportPagination';
// import DownloadButton from './DownloadButton';
// import { Loader2 } from 'lucide-react';


// export default function Report() {
//   const [filters, setFilters] = useState({
//     assignedTo: '',
//     createdBy: '',
//     taskType: '',
//     status: '',
//     createdAfter: '',
//     createdBefore: '',
//     sortBy: 'status',
//     sortDirection: 'DESC',
//     page: 0,
//     size: 10,
//   });
//   const [shouldFetch, setShouldFetch] = useState(false);
//   const [totalCount, setTotalCount] = useState(0);
//   const [allEmployees, setAllEmployees] = useState([]);
//   const [supervisors, setSupervisors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [tasks, setTasks] = useState([]); // New state for tasks
//   const accessToken = localStorage.getItem('accessToken');
//   const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;

//   useEffect(() => {
//     setLoading(true);
//     axios
//         .get(`${BASE_URL}/api/admin/users`, {
//           headers: { Authorization: `Bearer ${accessToken}` },
//         })
//         .then((res) => {
//           setAllEmployees(res.data.employees || []);
//           setLoading(false);
//         })
//         .catch((err) => {
//           console.error(err);
//           setError('Failed to load employees');
//           setLoading(false);
//         });
//   }, []);

//   useEffect(() => {
//     const selected = allEmployees.find((e) => e.id === Number(filters.createdBy));
//     if (selected?.role === 'MANAGER') {
//       axios
//           .get(`${BASE_URL}/api/admin/users/manager/${selected.id}`, {
//             headers: { Authorization: `Bearer ${accessToken}` },
//           })
//           .then((res) => setSupervisors(res.data.employees || []))
//           .catch((err) => console.error(err));
//     } else {
//       setSupervisors([]);
//       setFilters((prev) => ({ ...prev, assignedTo: '' }));
//     }
//   }, [filters.createdBy, allEmployees]);

//   const handleApply = () => {
//     setFilters((prev) => ({ ...prev, page: 0 }));
//     setShouldFetch(true);
//   };

//   const handleReset = () => {
//     setFilters({
//       assignedTo: '',
//       createdBy: '',
//       taskType: '',
//       status: '',
//       createdAfter: '',
//       createdBefore: '',
//       sortBy: 'status',
//       sortDirection: 'DESC',
//       page: 0,
//       size: 10,
//     });
//     setShouldFetch(true);
//     setTasks([]); // Clear tasks on reset
//   };
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
//       </div>
//     );
//   }
//   if (error) return <div>{error}</div>;

//   return (
//       <div className="space-y-4 p-6">
//         <ReportFilter
//             filters={filters}
//             setFilters={setFilters}
//             onApply={handleApply}
//             onReset={handleReset}
//             employees={allEmployees}
//             supervisors={supervisors}
//         />
//         <ReportTable
//             filters={filters}
//             shouldFetch={shouldFetch}
//             setShouldFetch={setShouldFetch}
//             setTotalCount={setTotalCount}
//             setTasks={setTasks} // Pass setTasks to update tasks state
//         />
//           <div className="flex justify-between">
//               <DownloadButton data={tasks} filters={filters} />
//               {/* Add DownloadButton with tasks data */}
//         <ReportPagination
//             filters={filters}
//             setFilters={setFilters}
//             totalCount={totalCount}
//             setShouldFetch={setShouldFetch}
//         />
//           </div>
//         <div className="text-right text-sm text-muted-foreground font-bold">
//           Total Records: {totalCount}
//         </div>
//       </div>
//   );
// }




// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import ReportFilter from './ReportFilter';
// import ReportTable from './ReportTable';
// import ReportPagination from './ReportPagination';
// import DownloadButton from './DownloadButton';
// import { Loader2 } from 'lucide-react';

// export default function Report() {
//   const [filters, setFilters] = useState({
//     assignedTo: '',
//     createdBy: '',
//     taskType: '',
//     status: '',
//     createdAfter: '',
//     createdBefore: '',
//     updatedAfter: '',
//     updatedBefore: '',
//     sortBy: 'status',
//     sortDirection: 'DESC',
//     page: 0,
//     size: 10,
//     viewColumns: [], // New field for selected columns
//   });
//   const [shouldFetch, setShouldFetch] = useState(false);
//   const [totalCount, setTotalCount] = useState(0);
//   const [allEmployees, setAllEmployees] = useState([]);
//   const [supervisors, setSupervisors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const accessToken = localStorage.getItem('accessToken');
//   const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;

//   useEffect(() => {
//     setLoading(true);
//     axios
//       .get(`${BASE_URL}/api/admin/users`, {
//         headers: { Authorization: `Bearer ${accessToken}` },
//       })
//       .then((res) => {
//         setAllEmployees(res.data.employees || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError('Failed to load employees');
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     const selected = allEmployees.find((e) => e.id === Number(filters.createdBy));
//     if (selected?.role === 'MANAGER') {
//       axios
//         .get(`${BASE_URL}/api/admin/users/manager/${selected.id}`, {
//           headers: { Authorization: `Bearer ${accessToken}` },
//         })
//         .then((res) => setSupervisors(res.data.employees || []))
//         .catch((err) => console.error(err));
//     } else {
//       setSupervisors([]);
//       setFilters((prev) => ({ ...prev, assignedTo: '' }));
//     }
//   }, [filters.createdBy, allEmployees]);

//   const handleApply = () => {
//     setFilters((prev) => ({ ...prev, page: 0 }));
//     setShouldFetch(true);
//   };

//   const handleReset = () => {
//     setFilters({
//       assignedTo: '',
//       createdBy: '',
//       taskType: '',
//       status: '',
//       createdAfter: '',
//       createdBefore: '',
//       updatedAfter: '',
//       updatedBefore: '',
//       sortBy: 'status',
//       sortDirection: 'DESC',
//       page: 0,
//       size: 10,
//       viewColumns: [], // Reset viewColumns
//     });
//     setShouldFetch(true);
//     setTasks([]);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
//       </div>
//     );
//   }

//   if (error) return <div>{error}</div>;

//   return (
//     <div className="space-y-4 p-6">
//       <ReportFilter
//         filters={filters}
//         setFilters={setFilters}
//         onApply={handleApply}
//         onReset={handleReset}
//         employees={allEmployees}
//         supervisors={supervisors}
//       />
//       <ReportTable
//         filters={filters}
//         shouldFetch={shouldFetch}
//         setShouldFetch={setShouldFetch}
//         setTotalCount={setTotalCount}
//         setTasks={setTasks}
//       />
//       <div className="flex justify-between">
//         <DownloadButton data={tasks} filters={filters} />
//         <ReportPagination
//           filters={filters}
//           setFilters={setFilters}
//           totalCount={totalCount}
//           setShouldFetch={setShouldFetch}
//         />
//       </div>
//       <div className="text-right text-sm text-muted-foreground font-bold">
//         Total Records: {totalCount}
//       </div>
//     </div>
//   );
// }


// // report.jsx
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import ReportFilter from './ReportFilter';
// import ReportTable from './ReportTable';
// import ReportPagination from './ReportPagination';
// import DownloadButton from './DownloadButton';
// import { Loader2 } from 'lucide-react';

// export default function Report() {
//   const [filters, setFilters] = useState({
//     assignedTo: '',
//     createdBy: '',
//     taskType: '',
//     status: '',
//     cropName: '', // Add cropName to filters
//     createdAfter: '',
//     createdBefore: '',
//     updatedAfter: '',
//     updatedBefore: '',
//     sortBy: 'status',
//     sortDirection: 'DESC',
//     page: 0,
//     size: 10,
//     viewColumns: [],
//   });
//   const [shouldFetch, setShouldFetch] = useState(false);
//   const [totalCount, setTotalCount] = useState(0);
//   const [allEmployees, setAllEmployees] = useState([]);
//   const [supervisors, setSupervisors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const accessToken = localStorage.getItem('accessToken');
//   const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;

//   useEffect(() => {
//     setLoading(true);
//     axios
//       .get(`${BASE_URL}/api/admin/users`, {
//         headers: { Authorization: `Bearer ${accessToken}` },
//       })
//       .then((res) => {
//         setAllEmployees(res.data.employees || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError('Failed to load employees');
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     const selected = allEmployees.find((e) => e.id === Number(filters.createdBy));
//     if (selected?.role === 'MANAGER') {
//       axios
//         .get(`${BASE_URL}/api/admin/users/manager/${selected.id}`, {
//           headers: { Authorization: `Bearer ${accessToken}` },
//         })
//         .then((res) => setSupervisors(res.data.employees || []))
//         .catch((err) => console.error(err));
//     } else {
//       setSupervisors([]);
//       setFilters((prev) => ({ ...prev, assignedTo: '' }));
//     }
//   }, [filters.createdBy, allEmployees]);

//   const handleApply = () => {
//     setFilters((prev) => ({ ...prev, page: 0 }));
//     setShouldFetch(true);
//   };

//   const handleReset = () => {
//     setFilters({
//       assignedTo: '',
//       createdBy: '',
//       taskType: '',
//       status: '',
//       cropName: '', // Reset cropName
//       createdAfter: '',
//       createdBefore: '',
//       updatedAfter: '',
//       updatedBefore: '',
//       sortBy: 'status',
//       sortDirection: 'DESC',
//       page: 0,
//       size: 10,
//       viewColumns: [],
//     });
//     setShouldFetch(true);
//     setTasks([]);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
//       </div>
//     );
//   }

//   if (error) return <div>{error}</div>;

//   return (
//     <div className="space-y-4 p-6">
//       <ReportFilter
//         filters={filters}
//         setFilters={setFilters}
//         onApply={handleApply}
//         onReset={handleReset}
//         employees={allEmployees}
//         supervisors={supervisors}
//       />
//       <ReportTable
//         filters={filters}
//         shouldFetch={shouldFetch}
//         setShouldFetch={setShouldFetch}
//         setTotalCount={setTotalCount}
//         setTasks={setTasks}
//       />
//       <div className="flex justify-between">
//         <DownloadButton data={tasks} filters={filters} />
//         <ReportPagination
//           filters={filters}
//           setFilters={setFilters}
//           totalCount={totalCount}
//           setShouldFetch={setShouldFetch}
//         />
//       </div>
//       <div className="text-right text-sm text-muted-foreground font-bold">
//         Total Records: {totalCount}
//       </div>
//     </div>
//   );
// }






// report.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReportFilter from './ReportFilter';
import ReportTable from './ReportTable';
import ReportPagination from './ReportPagination';
import DownloadButton from './DownloadButton';
import { Loader2 } from 'lucide-react';

export default function Report() {
  const [filters, setFilters] = useState({
    assignedTo: '',
    createdBy: '',
    taskType: '',
    status: '',
    valveName: '', // Add valveName
    cropName: '', // Keep cropName
    vehicleName: '', // Add vehicleName for FUEL
    vehicleNumber: '', // Add vehicleNumber for FUEL
    createdAfter: '',
    createdBefore: '',
    updatedAfter: '',
    updatedBefore: '',
    sortBy: 'status',
    sortDirection: 'DESC',
    page: 0,
    size: 10,
    viewColumns: [],
  });
  const [shouldFetch, setShouldFetch] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [allEmployees, setAllEmployees] = useState([]);
  const [supervisors, setSupervisors] = useState([]);
  const [valves, setValves] = useState([]); // Store valve data
  const [vehicles, setVehicles] = useState([]); // Store vehicle data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);
  const accessToken = localStorage.getItem('accessToken');
  const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;

  // useEffect(() => {
  //   setLoading(true);
  //   Promise.all([
  //     // Fetch employees
  //     axios.get(`${BASE_URL}/api/admin/users`, {
  //       headers: { Authorization: `Bearer ${accessToken}` },
  //     }),
  //     // Fetch valves
  //     axios.get(`${BASE_URL}/api/catalog/valve`, {
  //       headers: { Authorization: `Bearer ${accessToken}` },
  //     }),
  //     // Fetch vehicles
  //     axios.get(`${BASE_URL}/api/catalog/vehicle`, {
  //       headers: { Authorization: `Bearer ${accessToken}` },
  //     }),
  //   ])
  //     .then(([employeeRes, valveRes, vehicleRes]) => {
  //       setAllEmployees(employeeRes.data.employees || []);
  //       setValves(valveRes.data || []); // Adjust based on API response structure
  //       setVehicles(vehicleRes.data || []); // Adjust based on API response structure
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       console.error(err);
  //       setError('Failed to load data');
  //       setLoading(false);
  //     });
  // }, []);


  useEffect(() => {
  setLoading(true);

  Promise.all([
    // Fetch employees
    axios.get(`${BASE_URL}/api/admin/users`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }).catch(err => {
      if (err.response?.status === 404) {
        console.warn("Employees endpoint returned 404");
        return { data: { employees: [] } }; // Return default
      }
      throw err; // For any other error, rethrow
    }),

    // Fetch valves
    axios.get(`${BASE_URL}/api/catalog/valve`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }).catch(err => {
      if (err.response?.status === 404) {
        console.warn("Valves endpoint returned 404");
        return { data: [] };
      }
      throw err;
    }),

    // Fetch vehicles
    axios.get(`${BASE_URL}/api/catalog/vehicle`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }).catch(err => {
      if (err.response?.status === 404) {
        console.warn("Vehicles endpoint returned 404");
        return { data: [] }; // Default empty array
      }
      throw err;
    }),
  ])
    .then(([employeeRes, valveRes, vehicleRes]) => {
      setAllEmployees(employeeRes.data.employees || []);
      setValves(valveRes.data || []);
      setVehicles(vehicleRes.data || []);
      setLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setError('Failed to load data');
      setLoading(false);
    });
}, []);


  useEffect(() => {
    const selected = allEmployees.find((e) => e.id === Number(filters.createdBy));
    if (selected?.role === 'MANAGER') {
      axios
        .get(`${BASE_URL}/api/admin/users/manager/${selected.id}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
        .then((res) => setSupervisors(res.data.employees || []))
        .catch((err) => console.error(err));
    } else {
      setSupervisors([]);
      setFilters((prev) => ({ ...prev, assignedTo: '' }));
    }
  }, [filters.createdBy, allEmployees]);

  const handleApply = () => {
    setFilters((prev) => ({ ...prev, page: 0 }));
    setShouldFetch(true);
  };

  const handleReset = () => {
    setFilters({
      assignedTo: '',
      createdBy: '',
      taskType: '',
      status: '',
      valveName: '',
      cropName: '',
      vehicleName: '',
      vehicleNumber: '',
      createdAfter: '',
      createdBefore: '',
      updatedAfter: '',
      updatedBefore: '',
      sortBy: 'status',
      sortDirection: 'DESC',
      page: 0,
      size: 10,
      viewColumns: [],
    });
    setShouldFetch(true);
    setTasks([]);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (error) return <div>{error}</div>;

  return (
    <div className="space-y-4 p-6">
      <ReportFilter
        filters={filters}
        setFilters={setFilters}
        onApply={handleApply}
        onReset={handleReset}
        employees={allEmployees}
        supervisors={supervisors}
        valves={valves} // Pass valves
        vehicles={vehicles} // Pass vehicles
      />
      <ReportTable
        filters={filters}
        shouldFetch={shouldFetch}
        setShouldFetch={setShouldFetch}
        setTotalCount={setTotalCount}
        setTasks={setTasks}
      />
      <div className="flex justify-between">
        <DownloadButton data={tasks} filters={filters} />
        <ReportPagination
          filters={filters}
          setFilters={setFilters}
          totalCount={totalCount}
          setShouldFetch={setShouldFetch}
        />
      </div>
      <div className="text-right text-sm text-muted-foreground font-bold">
        Total Records: {totalCount}
      </div>
    </div>
  );
}