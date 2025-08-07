// // import React from 'react';
// // import { Button } from '@/components/ui/button';
// // import { Input } from '@/components/ui/input';
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from '@/components/ui/select';

// // export default function ReportFilter({ filters, setFilters, onApply, onReset, employees, supervisors }) {
// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setFilters({ ...filters, [name]: value });
// //   };

// //   const handleSelectChange = (key, value) => {
// //     setFilters({ ...filters, [key]: value === 'all' ? '' : value });
// //   };

// //   const creatorOptions = [
// //     { id: '', name: 'All' },
// //     ...employees.filter((e) => e.role === 'MANAGER' || e.role === 'SUPERVISOR'),
// //   ];

// //   return (
// //     <div className="flex gap-4">
// //       <div className="flex flex-cols-1 md:flex-cols-4 gap-4">
// //         {/* Created By */}
// //         <div className="space-y-2">
// //           <label htmlFor="createdBy" className="text-sm font-medium">
// //             Created By
// //           </label>
// //           <Select
// //             value={filters.createdBy || 'all'}
// //             onValueChange={(val) => handleSelectChange('createdBy', val)}
// //           >
// //             <SelectTrigger id="createdBy">
// //               <SelectValue placeholder="Select Creator" />
// //             </SelectTrigger>
// //             <SelectContent>
// //               {creatorOptions.map((emp) => (
// //                 <SelectItem key={emp.id || 'all'} value={emp.id || 'all'}>
// //                   {emp.name}
// //                 </SelectItem>
// //               ))}
// //             </SelectContent>
// //           </Select>
// //         </div>

// //         {/* Assigned To (Conditional) */}
// //         {filters.createdBy &&
// //           employees.find((e) => e.id === Number(filters.createdBy))?.role === 'MANAGER' &&
// //           supervisors.length > 0 && (
// //             <div className="space-y-2">
// //               <label htmlFor="assignedTo" className="text-sm font-medium">
// //                 Assigned To
// //               </label>
// //               <Select
// //                 value={filters.assignedTo || 'all'}
// //                 onValueChange={(val) => handleSelectChange('assignedTo', val)}
// //               >
// //                 <SelectTrigger id="assignedTo">
// //                   <SelectValue placeholder="Select Assignee" />
// //                 </SelectTrigger>
// //                 <SelectContent>
// //                   <SelectItem value="all">All</SelectItem>
// //                   {supervisors.map((emp) => (
// //                     <SelectItem key={emp.id} value={String(emp.id)}>
// //                       {emp.name}
// //                     </SelectItem>
// //                   ))}
// //                 </SelectContent>
// //               </Select>
// //             </div>
// //           )}

// //         {/* Status */}
// //         <div className="space-y-2">
// //           <label htmlFor="status" className="text-sm font-medium">
// //             Status
// //           </label>
// //           <Select
// //             value={filters.status || 'all'}
// //             onValueChange={(val) => handleSelectChange('status', val)}
// //           >
// //             <SelectTrigger id="status">
// //               <SelectValue placeholder="Select Status" />
// //             </SelectTrigger>
// //             <SelectContent>
// //               <SelectItem value="all">All</SelectItem>
// //               <SelectItem value="approved">APPROVED</SelectItem>
// //               <SelectItem value="rejected">REJECTED</SelectItem>
// //               <SelectItem value="implemented">IMPLEMENTED</SelectItem>
// //               <SelectItem value="submitted">SUBMITTED</SelectItem>
// //             </SelectContent>
// //           </Select>
// //         </div>

// //         {/* Task Type */}
// //         <div className="space-y-2">
// //           <label htmlFor="taskType" className="text-sm font-medium">
// //             Task Type
// //           </label>
// //           <Select
// //             value={filters.taskType || 'all'}
// //             onValueChange={(val) => handleSelectChange('taskType', val)}
// //           >
// //             <SelectTrigger id="taskType">
// //               <SelectValue placeholder="Select Task Type" />
// //             </SelectTrigger>
// //             <SelectContent>
// //               <SelectItem value="all">All</SelectItem>
// //               <SelectItem value="SCOUTING">SCOUTING</SelectItem>
// //               <SelectItem value="FUEL">FUEL</SelectItem>
// //               <SelectItem value="YIELD">YIELD</SelectItem>
// //               <SelectItem value="SPRAYING">SPRAYING</SelectItem>
// //               <SelectItem value="SOWING">SOWING</SelectItem>
// //             </SelectContent>
// //           </Select>
// //         </div>

// //         {/* Date Filters */}
// //         <div className="space-y-2">
// //           <label htmlFor="createdAfter" className="text-sm font-medium">
// //             Created After
// //           </label>
// //           <Input
// //             id="createdAfter"
// //             name="createdAfter"
// //             type="date"
// //             value={filters.createdAfter || ''}
// //             onChange={handleInputChange}
// //             className="w-full"
// //             title="Select the earliest creation date"
// //           />
// //         </div>

// //         <div className="space-y-2">
// //           <label htmlFor="createdBefore" className="text-sm font-medium">
// //             Created Before
// //           </label>
// //           <Input
// //             id="createdBefore"
// //             name="createdBefore"
// //             type="date"
// //             value={filters.createdBefore || ''}
// //             onChange={handleInputChange}
// //             className="w-full"
// //             title="Select the latest creation date"
// //           />
// //         </div>

// //         <div className="space-y-2">
// //           <label htmlFor="updatedAfter" className="text-sm font-medium">
// //             Updated After
// //           </label>
// //           <Input
// //             id="updatedAfter"
// //             name="updatedAfter"
// //             type="date"
// //             value={filters.updatedAfter || ''}
// //             onChange={handleInputChange}
// //             className="w-full"
// //             title="Select the earliest update date"
// //           />
// //         </div>

// //         <div className="space-y-2">
// //           <label htmlFor="updatedBefore" className="text-sm font-medium">
// //             Updated Before
// //           </label>
// //           <Input
// //             id="updatedBefore"
// //             name="updatedBefore"
// //             type="date"
// //             value={filters.updatedBefore || ''}
// //             onChange={handleInputChange}
// //             className="w-full"
// //             title="Select the latest update date"
// //           />
// //         </div>
// //       </div>

// //       {/* Action Buttons */}
// //       <div className="flex justify-end space-y-2 gap-2">
// //         <Button onClick={onReset} variant="outline">
// //           Reset
// //         </Button>
// //         <Button onClick={onApply}>Apply Filter</Button>
// //       </div>
// //     </div>
// //   );
// // }

// import React from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';

// export default function ReportFilter({
//   filters,
//   setFilters,
//   onApply,
//   onReset,
//   employees,
//   supervisors,
// }) {
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFilters({ ...filters, [name]: value });
//   };

//   const handleSelectChange = (key, value) => {
//     setFilters({ ...filters, [key]: value === 'all' ? '' : value });
//   };

//   const creatorOptions = [
//     { id: '', name: 'All' },
//     ...employees.filter((e) => e.role === 'MANAGER' || e.role === 'SUPERVISOR'),
//   ];

//   return (
//     <div className="space-y-4 w-full">
//       {/* All Filters in one wrapping div */}
//       <div className="flex flex-wrap gap-4">
//         {/* Created By */}
//         <div className="flex flex-col !min-w-[50px]">
//           <label htmlFor="createdBy" className="text-sm font-medium">
//             Created By
//           </label>
//           <Select
//             value={filters.createdBy || 'all'}
//             onValueChange={(val) => handleSelectChange('createdBy', val)}
//           >
//             <SelectTrigger id="createdBy" className="min-w-[100px]">
//               <SelectValue placeholder="Select Creator" />
//             </SelectTrigger>
//             <SelectContent>
//               {creatorOptions.map((emp) => (
//                 <SelectItem key={emp.id || 'all'} value={emp.id || 'all'}>
//                   {emp.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>

//         {/* Assigned To */}
//         {filters.createdBy &&
//           employees.find((e) => e.id === Number(filters.createdBy))?.role === 'MANAGER' &&
//           supervisors.length > 0 && (
//             <div className="flex flex-col min-w-[50px]">
//               <label htmlFor="assignedTo" className="text-sm font-medium">
//                 Assigned To
//               </label>
//               <Select
//                 value={filters.assignedTo || 'all'}
//                 onValueChange={(val) => handleSelectChange('assignedTo', val)}
//               >
//                 <SelectTrigger id="assignedTo" className="min-w-[100px]">
//                   <SelectValue placeholder="Select Assignee" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All</SelectItem>
//                   {supervisors.map((emp) => (
//                     <SelectItem key={emp.id} value={String(emp.id)}>
//                       {emp.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           )}

//         {/* Status */}
//         <div className="flex flex-col min-w-[100px]">
//           <label htmlFor="status" className="text-sm font-medium">
//             Status
//           </label>
//           <Select
//             value={filters.status || 'all'}
//             onValueChange={(val) => handleSelectChange('status', val)}
//           >
//             <SelectTrigger id="status" className="min-w-[100px]">
//               <SelectValue placeholder="Select Status" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All</SelectItem>
//               <SelectItem value="approved">APPROVED</SelectItem>
//               <SelectItem value="rejected">REJECTED</SelectItem>
//               <SelectItem value="implemented">IMPLEMENTED</SelectItem>
//               <SelectItem value="submitted">SUBMITTED</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         {/* Task Type */}
//         <div className="flex flex-col min-w-[50px]">
//           <label htmlFor="taskType" className="text-sm font-medium">
//             Task Type
//           </label>
//           <Select
//             value={filters.taskType || 'all'}
//             onValueChange={(val) => handleSelectChange('taskType', val)}
//           >
//             <SelectTrigger id="taskType" className="min-w-[100px]">
//               <SelectValue placeholder="Select Task Type" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All</SelectItem>
//               <SelectItem value="SCOUTING">SCOUTING</SelectItem>
//               <SelectItem value="FUEL">FUEL</SelectItem>
//               <SelectItem value="YIELD">YIELD</SelectItem>
//               <SelectItem value="SPRAYING">SPRAYING</SelectItem>
//               <SelectItem value="SOWING">SOWING</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         {/* Date Filters */}
//         {[
//           ['createdAfter', 'Created After'],
//           ['createdBefore', 'Created Before'],
//           ['updatedAfter', 'Updated After'],
//           ['updatedBefore', 'Updated Before'],
//         ].map(([name, label]) => (
//           <div key={name} className="flex flex-col min-w-[50px]">
//             <label htmlFor={name} className="text-sm font-medium">
//               {label}
//             </label>
//             <Input
//               id={name}
//               name={name}
//               type="date"
//               value={filters[name] || ''}
//               onChange={handleInputChange}
//             />
//           </div>
//         ))}
//       </div>

//       {/* Action Buttons Row */}
//       <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
//         <Button onClick={onReset}  className="w-full sm:w-auto bg-orange-400 hover:bg-orange-600">
//           Reset
//         </Button>
//         <Button onClick={onApply} className="w-full sm:w-auto">
//           Apply Filter
//         </Button>
//       </div>
//     </div>
//   );
// }




// import React from 'react';
// import Select from 'react-select';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import {
//   Select as ShadcnSelect,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';

// // Predefined detailsJson schema for each task type
// const taskTypeColumns = {
//   SCOUTING: [
//     'valveName',
//     'cropName',
//     'row',
//     'treeNo',
//     'scoutingDate',
//     'nameOfDisease',
//     'noOfFruitSeen',
//     'noOfFlowersSeen',
//     'noOfFruitsDropped',
    
//   ],
//   SPRAYING: [
//     'cropName',
//     'row',
//     'fieldArea',
//     'targetPest',
//     'chemicalName',
//     'dosage',
//     'sprayingDate',
//     'sprayingMethod',
//     'weatherCondition',
//   ],
//   SOWING: [
//     'cropName',
//     'row',
    
    
//     'fieldArea',
    
//     'seedUnit',
//     'seedVariety',
//     'seedQuantity',
//     'sowingDate',
//     'sowingMethod',
//     'seedTreatment',
//     'soilCondition',
//     'weatherCondition',
//     'spacingBetweenRows',
//     'spacingBetweenPlants',
//   ],
//   YIELD: [
    
//     'cropName',
//     'row',
    
//     'fieldArea',
//     'yieldUnit',
//     'harvestDate',
//     'qualityGrade',
//     'harvestMethod',
//     'yieldQuantity',
//     'moistureContent',
//   ],
//   FUEL: [
//     'unit',
//     'fuelType',
//     'quantity',
//     'driverName',
//     'vehicleName',
//     'vehicleNumber',
//     'fuelDate',
//   ],
// };

// // Helper function to format column headers
// const formatColumnHeader = (key) => {
//   return key
//     .replace(/([A-Z])/g, ' $1')
//     .replace(/^./, (str) => str.toUpperCase())
//     .replace('No Of', 'No. of')
//     .trim();
// };

// export default function ReportFilter({
//   filters,
//   setFilters,
//   onApply,
//   onReset,
//   employees,
//   supervisors,
// }) {
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFilters({ ...filters, [name]: value });
//   };

//   const handleSelectChange = (key, value) => {
//     const newFilters = { ...filters, [key]: value === 'all' ? '' : value };
//     if (key === 'taskType') {
//       newFilters.viewColumns = taskTypeColumns[value] || []; // Set all columns by default
//     }
//     setFilters(newFilters);
//   };

//   const handleViewColumnsChange = (selectedOptions) => {
//     const selectedValues = selectedOptions
//       ? selectedOptions.map((option) => option.value)
//       : [];
//     setFilters({ ...filters, viewColumns: selectedValues });
//   };

//   const creatorOptions = [
//     { id: '', name: 'All' },
//     ...employees.filter((e) => e.role === 'MANAGER' || e.role === 'SUPERVISOR'),
//   ];

//   // Get available columns for the selected task type
//   const availableColumns = filters.taskType
//     ? [{ value: 'all', label: 'All' }, ...taskTypeColumns[filters.taskType].map((key) => ({
//         value: key,
//         label: formatColumnHeader(key),
//       }))]
//     : [];

//   return (
//     <div className="space-y-4 w-full">
//       <div className="flex flex-wrap gap-4">
//         {/* Created By */}
//         <div className="flex flex-col min-w-[100px]">
//           <label htmlFor="createdBy" className="text-sm font-medium">
//             Created By
//           </label>
//           <ShadcnSelect
//             value={filters.createdBy || 'all'}
//             onValueChange={(val) => handleSelectChange('createdBy', val)}
//           >
//             <SelectTrigger id="createdBy" className="min-w-[100px]">
//               <SelectValue placeholder="Select Creator" />
//             </SelectTrigger>
//             <SelectContent>
//               {creatorOptions.map((emp) => (
//                 <SelectItem key={emp.id || 'all'} value={emp.id || 'all'}>
//                   {emp.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </ShadcnSelect>
//         </div>
//         {/* Assigned To */}
//         {filters.createdBy &&
//           employees.find((e) => e.id === Number(filters.createdBy))?.role === 'MANAGER' &&
//           supervisors.length > 0 && (
//             <div className="flex flex-col min-w-[100px]">
//               <label htmlFor="assignedTo" className="text-sm font-medium">
//                 Assigned To
//               </label>
//               <ShadcnSelect
//                 value={filters.assignedTo || 'all'}
//                 onValueChange={(val) => handleSelectChange('assignedTo', val)}
//               >
//                 <SelectTrigger id="assignedTo" className="min-w-[100px]">
//                   <SelectValue placeholder="Select Assignee" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All</SelectItem>
//                   {supervisors.map((emp) => (
//                     <SelectItem key={emp.id} value={String(emp.id)}>
//                       {emp.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </ShadcnSelect>
//             </div>
//           )}
//         {/* Status */}
//         <div className="flex flex-col min-w-[100px]">
//           <label htmlFor="status" className="text-sm font-medium">
//             Status
//           </label>
//           <ShadcnSelect
//             value={filters.status || 'all'}
//             onValueChange={(val) => handleSelectChange('status', val)}
//           >
//             <SelectTrigger id="status" className="min-w-[100px]">
//               <SelectValue placeholder="Select Status" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All</SelectItem>
//               <SelectItem value="approved">APPROVED</SelectItem>
//               <SelectItem value="rejected">REJECTED</SelectItem>
//               <SelectItem value="implemented">IMPLEMENTED</SelectItem>
//               <SelectItem value="submitted">SUBMITTED</SelectItem>
//             </SelectContent>
//           </ShadcnSelect>
//         </div>
//         {/* Task Type */}
//         <div className="flex flex-col min-w-[100px]">
//           <label htmlFor="taskType" className="text-sm font-medium">
//             Task Type
//           </label>
//           <ShadcnSelect
//             value={filters.taskType || ''}
//             onValueChange={(val) => handleSelectChange('taskType', val)}
//           >
//             <SelectTrigger id="taskType" className="min-w-[100px]">
//               <SelectValue placeholder="Select Task Type" />
//             </SelectTrigger>
//             <SelectContent>
//               {['SCOUTING', 'FUEL', 'YIELD', 'SPRAYING', 'SOWING'].map((type) => (
//                 <SelectItem key={type} value={type}>
//                   {type}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </ShadcnSelect>
//         </div>
//         {/* View Columns */}
//         {filters.taskType && (
//           <div className="flex flex-col min-w-[150px]">
//             <label htmlFor="viewColumns" className="text-sm font-medium">
//               View Columns
//             </label>
//             <Select
//               isMulti
//               options={availableColumns}
//               value={availableColumns.filter((option) =>
//                 filters.viewColumns.includes(option.value)
//               )}
//               onChange={handleViewColumnsChange}
//               className="basic-multi-select text-sm font-medium"
//               classNamePrefix="select"
//               placeholder="Select Columns"
//               isDisabled={!filters.taskType}
//               styles={{
//                 control: (provided) => ({
//                   ...provided,
//                   backgroundColor: '#f1f1f1',
//                   borderRadius: '8px',
//                   border: '1px solid #d1d5db',
//                   boxShadow: 'none',
//                   minHeight: '38px',
//                   '&:hover': {
//                     borderColor: '#9ca3af',
//                   },
//                 }),
//                 menu: (provided) => ({
//                   ...provided,
//                   borderRadius: '4px',
//                   border: '1px solid #d1d5db',
//                   boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
//                 }),
//                 option: (provided, state) => ({
//                   ...provided,
//                   backgroundColor: state.isSelected ? '#e5e7eb' : 'white',
//                   color: state.isSelected ? 'black' : 'inherit',
//                   '&:hover': {
//                     backgroundColor: '#f3f4f6',
//                   },
//                 }),
//                 multiValue: (provided) => ({
//                   ...provided,
//                   backgroundColor: '#e5e7eb',
//                   borderRadius: '4px',
//                 }),
//                 multiValueLabel: (provided) => ({
//                   ...provided,
//                   color: 'black',
//                 }),
//                 multiValueRemove: (provided) => ({
//                   ...provided,
//                   color: '#9ca3af',
//                   '&:hover': {
//                     backgroundColor: '#d1d5db',
//                     color: 'black',
//                   },
//                 }),
//               }}
//             />
//           </div>
//         )}
//         {/* Date Filters */}
//         {[
//           ['createdAfter', 'Created After'],
//           ['createdBefore', 'Created Before'],
//           ['updatedAfter', 'Updated After'],
//           ['updatedBefore', 'Updated Before'],
//         ].map(([name, label]) => (
//           <div key={name} className="flex flex-col min-w-[100px]">
//             <label htmlFor={name} className="text-sm font-medium">
//               {label}
//             </label>
//             <Input
//               id={name}
//               name={name}
//               type="date"
//               value={filters[name] || ''}
//               onChange={handleInputChange}
//             />
//           </div>
//         ))}
//       </div>
//       {/* Action Buttons Row */}
//       <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
//         <Button onClick={onReset} className="w-full sm:w-auto bg-orange-400 hover:bg-orange-600">
//           Reset
//         </Button>
//         <Button onClick={onApply} className="w-full sm:w-auto">
//           Apply Filter
//         </Button>
//       </div>
//     </div>
//   );
// }



// reportFilter.jsx
import React from 'react';
import Select from 'react-select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select as ShadcnSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Predefined detailsJson schema for each task type
const taskTypeColumns = {
  SCOUTING: [
    'valveName',
    'cropName',
    'row',
    'treeNo',
    'scoutingDate',
    'nameOfDisease',
    'noOfFruitSeen',
    'noOfFlowersSeen',
    'noOfFruitsDropped',
  ],
  SPRAYING: [
    'cropName',
    'row',
    'fieldArea',
    'targetPest',
    'chemicalName',
    'dosage',
    'sprayingDate',
    'sprayingMethod',
    'weatherCondition',
  ],
  SOWING: [
    'cropName',
    'row',
    'fieldArea',
    'seedUnit',
    'seedVariety',
    'seedQuantity',
    'sowingDate',
    'sowingMethod',
    'seedTreatment',
    'soilCondition',
    'weatherCondition',
    'spacingBetweenRows',
    'spacingBetweenPlants',
  ],
  YIELD: [
    'cropName',
    'row',
    'fieldArea',
    'yieldUnit',
    'harvestDate',
    'qualityGrade',
    'harvestMethod',
    'yieldQuantity',
    'moistureContent',
  ],
  FUEL: [
    'unit',
    'fuelType',
    'quantity',
    'driverName',
    'vehicleName',
    'vehicleNumber',
    'fuelDate',
  ],
};

// Hardcoded crop names (replace with API call if available)
const cropOptions = [
  { value: '', label: 'All' },
  { value: 'CUSTARD-APPLE', label: 'Custard Apple' },
  { value: 'WHEAT', label: 'Wheat' },
  { value: 'RICE', label: 'Rice' },
];

// Helper function to format column headers
const formatColumnHeader = (key) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .replace('No Of', 'No. of')
    .trim();
};

export default function ReportFilter({
  filters,
  setFilters,
  onApply,
  onReset,
  employees,
  supervisors,
}) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSelectChange = (key, value) => {
    const newFilters = { ...filters, [key]: value === 'all' ? '' : value };
    if (key === 'taskType') {
      newFilters.viewColumns = taskTypeColumns[value] || [];
    }
    setFilters(newFilters);
  };

  const handleViewColumnsChange = (selectedOptions) => {
    const selectedValues = selectedOptions
      ? selectedOptions.map((option) => option.value)
      : [];
    setFilters({ ...filters, viewColumns: selectedValues });
  };

  const creatorOptions = [
    { id: '', name: 'All' },
    ...employees.filter((e) => e.role === 'MANAGER' || e.role === 'SUPERVISOR'),
  ];

  const availableColumns = filters.taskType
    ? [{ value: 'all', label: 'All' }, ...taskTypeColumns[filters.taskType].map((key) => ({
        value: key,
        label: formatColumnHeader(key),
      }))]
    : [];

  return (
    <div className="space-y-4 w-full">
      <div className="flex flex-wrap gap-4">
        {/* Created By */}
        <div className="flex flex-col min-w-[100px]">
          <label htmlFor="createdBy" className="text-sm font-medium">
            Created By
          </label>
          <ShadcnSelect
            value={filters.createdBy || 'all'}
            onValueChange={(val) => handleSelectChange('createdBy', val)}
          >
            <SelectTrigger id="createdBy" className="min-w-[100px]">
              <SelectValue placeholder="Select Creator" />
            </SelectTrigger>
            <SelectContent>
              {creatorOptions.map((emp) => (
                <SelectItem key={emp.id || 'all'} value={emp.id || 'all'}>
                  {emp.name}
                </SelectItem>
              ))}
            </SelectContent>
          </ShadcnSelect>
        </div>
        {/* Assigned To */}
        {filters.createdBy &&
          employees.find((e) => e.id === Number(filters.createdBy))?.role === 'MANAGER' &&
          supervisors.length > 0 && (
            <div className="flex flex-col min-w-[100px]">
              <label htmlFor="assignedTo" className="text-sm font-medium">
                Assigned To
              </label>
              <ShadcnSelect
                value={filters.assignedTo || 'all'}
                onValueChange={(val) => handleSelectChange('assignedTo', val)}
              >
                <SelectTrigger id="assignedTo" className="min-w-[100px]">
                  <SelectValue placeholder="Select Assignee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {supervisors.map((emp) => (
                    <SelectItem key={emp.id} value={String(emp.id)}>
                      {emp.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </ShadcnSelect>
            </div>
          )}
        {/* Status */}
        <div className="flex flex-col min-w-[100px]">
          <label htmlFor="status" className="text-sm font-medium">
            Status
          </label>
          <ShadcnSelect
            value={filters.status || 'all'}
            onValueChange={(val) => handleSelectChange('status', val)}
          >
            <SelectTrigger id="status" className="min-w-[100px]">
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="approved">APPROVED</SelectItem>
              <SelectItem value="rejected">REJECTED</SelectItem>
              <SelectItem value="implemented">IMPLEMENTED</SelectItem>
              <SelectItem value="submitted">SUBMITTED</SelectItem>
            </SelectContent>
          </ShadcnSelect>
        </div>
        {/* Task Type */}
        <div className="flex flex-col min-w-[100px]">
          <label htmlFor="taskType" className="text-sm font-medium">
            Task Type
          </label>
          <ShadcnSelect
            value={filters.taskType || ''}
            onValueChange={(val) => handleSelectChange('taskType', val)}
          >
            <SelectTrigger id="taskType" className="min-w-[100px]">
              <SelectValue placeholder="Select Task Type" />
            </SelectTrigger>
            <SelectContent>
              {['SCOUTING', 'FUEL', 'YIELD', 'SPRAYING', 'SOWING'].map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </ShadcnSelect>
        </div>

        {/* Crop Name - hide when taskType is FUEL */}
{filters.taskType !== 'FUEL' && (
  <div className="flex flex-col min-w-[100px]">
    <label htmlFor="cropName" className="text-sm font-medium">
      Crop Name
    </label>
    <ShadcnSelect
      value={filters.cropName || 'all'}
      onValueChange={(val) => handleSelectChange('cropName', val)}
    >
      <SelectTrigger id="cropName" className="min-w-[100px]">
        <SelectValue placeholder="Select Crop" />
      </SelectTrigger>
      <SelectContent>
        {cropOptions.map((crop) => (
          <SelectItem key={crop.value || 'all'} value={crop.value || 'all'}>
            {crop.label}
          </SelectItem>
        ))}
      </SelectContent>
    </ShadcnSelect>
  </div>
)}





        {/* View Columns */}
        {filters.taskType && (
          <div className="flex flex-col min-w-[150px]">
            <label htmlFor="viewColumns" className="text-sm font-medium">
              View Columns
            </label>
            <Select
              isMulti
              options={availableColumns}
              value={availableColumns.filter((option) =>
                filters.viewColumns.includes(option.value)
              )}
              onChange={handleViewColumnsChange}
              className="basic-multi-select text-sm font-medium"
              classNamePrefix="select"
              placeholder="Select Columns"
              isDisabled={!filters.taskType}
              styles={{
                control: (provided) => ({
                  ...provided,
                  backgroundColor: '#f1f1f1',
                  borderRadius: '8px',
                  border: '1px solid #d1d5db',
                  boxShadow: 'none',
                  minHeight: '38px',
                  '&:hover': {
                    borderColor: '#9ca3af',
                  },
                }),
                menu: (provided) => ({
                  ...provided,
                  borderRadius: '4px',
                  border: '1px solid #d1d5db',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isSelected ? '#e5e7eb' : 'white',
                  color: state.isSelected ? 'black' : 'inherit',
                  '&:hover': {
                    backgroundColor: '#f3f4f6',
                  },
                }),
                multiValue: (provided) => ({
                  ...provided,
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px',
                }),
                multiValueLabel: (provided) => ({
                  ...provided,
                  color: 'black',
                }),
                multiValueRemove: (provided) => ({
                  ...provided,
                  color: '#9ca3af',
                  '&:hover': {
                    backgroundColor: '#d1d5db',
                    color: 'black',
                  },
                }),
              }}
            />
          </div>
        )}
        {/* Date Filters */}
        {[
          ['createdAfter', 'Created After'],
          ['createdBefore', 'Created Before'],
          ['updatedAfter', 'Updated After'],
          ['updatedBefore', 'Updated Before'],
        ].map(([name, label]) => (
          <div key={name} className="flex flex-col min-w-[100px]">
            <label htmlFor={name} className="text-sm font-medium">
              {label}
            </label>
            <Input
              id={name}
              name={name}
              type="date"
              value={filters[name] || ''}
              onChange={handleInputChange}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
        <Button onClick={onReset} className="w-full sm:w-auto bg-orange-400 hover:bg-orange-600">
          Reset
        </Button>
        <Button onClick={onApply} className="w-full sm:w-auto">
          Apply Filter
        </Button>
      </div>
    </div>
  );
}