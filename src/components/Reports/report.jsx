import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReportFilter from './ReportFilter';
import ReportTable from './ReportTable';
import ReportPagination from './ReportPagination';
import DownloadButton from './DownloadButton';
import { Loader2 } from 'lucide-react';
import ViewTask from './view-task';

export default function Report() {
  const [filters, setFilters] = useState({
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
  const [shouldFetch, setShouldFetch] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [allEmployees, setAllEmployees] = useState([]);
  const [supervisors, setSupervisors] = useState([]);
  const [valves, setValves] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);
  
  // NEW: Navigation state - minimal addition
  const [currentTaskIndex, setCurrentTaskIndex] = useState(null);
  const [viewTaskOpen, setViewTaskOpen] = useState(false);

  const accessToken = localStorage.getItem('accessToken');
  const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;

  useEffect(() => {
    setLoading(true);

    Promise.all([
      axios.get(`${BASE_URL}/api/admin/users`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }).catch(err => {
        if (err.response?.status === 404) {
          console.warn("Employees endpoint returned 404");
          return { data: { employees: [] } };
        }
        throw err;
      }),

      axios.get(`${BASE_URL}/api/catalog/valve`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }).catch(err => {
        if (err.response?.status === 404) {
          console.warn("Valves endpoint returned 404");
          return { data: [] };
        }
        throw err;
      }),

      axios.get(`${BASE_URL}/api/catalog/vehicle`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }).catch(err => {
        if (err.response?.status === 404) {
          console.warn("Vehicles endpoint returned 404");
          return { data: [] };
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

  // NEW: Simple navigation handlers
  const handleViewTask = (taskIndex) => {
    setCurrentTaskIndex(taskIndex);
    setViewTaskOpen(true);
  };

  const handleTaskNavigate = (direction) => {
    if (currentTaskIndex === null) return;

    if (direction === 'next') {
      // If at last task of current page, go to next page
      if (currentTaskIndex === tasks.length - 1) {
        const nextPage = filters.page + 1;
        if (nextPage * filters.size < totalCount) {
          setFilters(prev => ({ ...prev, page: nextPage }));
          setShouldFetch(true);
          setCurrentTaskIndex(0); // Will be set to 0 after new tasks load
        }
      } else {
        setCurrentTaskIndex(currentTaskIndex + 1);
      }
    } else if (direction === 'prev') {
      // If at first task of current page, go to previous page
      if (currentTaskIndex === 0) {
        const prevPage = filters.page - 1;
        if (prevPage >= 0) {
          setFilters(prev => ({ ...prev, page: prevPage }));
          setShouldFetch(true);
          // Will be set to last task after new tasks load
        }
      } else {
        setCurrentTaskIndex(currentTaskIndex - 1);
      }
    }
  };

  // NEW: Reset navigation when tasks change (page change)
  useEffect(() => {
    if (tasks.length > 0 && currentTaskIndex === null) {
      // If we have tasks but no current index, and we're navigating pages
      // Set to first task for next page, or maintain position
      setCurrentTaskIndex(0);
    }
  }, [tasks, currentTaskIndex]);

  const handleApply = () => {
    setFilters((prev) => ({ ...prev, page: 0 }));
    setShouldFetch(true);
    setCurrentTaskIndex(null); // Reset navigation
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
    setCurrentTaskIndex(null); // Reset navigation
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
        valves={valves}
        vehicles={vehicles}
      />
      <ReportTable
        filters={filters}
        shouldFetch={shouldFetch}
        setShouldFetch={setShouldFetch}
        setTotalCount={setTotalCount}
        setTasks={setTasks}
        tasks={tasks}
        onTaskClick={handleViewTask} // NEW: Pass click handler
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

      {/* NEW: ViewTask with navigation */}
      {viewTaskOpen && currentTaskIndex !== null && tasks[currentTaskIndex] && (
        <ViewTask
          task={tasks[currentTaskIndex]}
          open={viewTaskOpen}
          onClose={() => {
            setViewTaskOpen(false);
            setCurrentTaskIndex(null);
          }}
          onStatusUpdate={(updatedTask) => {
            // Update the task in the current tasks list
            const updatedTasks = tasks.map(t => 
              t.id === updatedTask.id ? updatedTask : t
            );
            setTasks(updatedTasks);
            setShouldFetch(false); // Refresh to ensure consistency
          }}
          onNavigate={handleTaskNavigate}
          hasNext={currentTaskIndex < tasks.length - 1 || (filters.page + 1) * filters.size < totalCount}
          hasPrev={currentTaskIndex > 0 || filters.page > 0}
          currentIndex={currentTaskIndex + 1}
          totalCount={totalCount}
        />
      )}
    </div>
  );
}