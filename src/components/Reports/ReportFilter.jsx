// // import React, { useMemo } from 'react';
// // import Select from 'react-select';
// // import { Button } from '@/components/ui/button';
// // import { Input } from '@/components/ui/input';
// // import {
// //   Select as ShadcnSelect,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from '@/components/ui/select';

// // // Predefined detailsJson schema for each task type
// // const taskTypeColumns = {
// //   SCOUTING: [
// //     'valveName',
// //     'cropName',
// //     'row',
// //     'treeNo',
// //     'scoutingDate',
// //     'nameOfDisease',
// //     'noOfFruitSeen',
// //     'noOfFlowersSeen',
// //     'noOfFruitsDropped',
// //   ],
// //   SPRAYING: [
// //     'cropName',
// //     'row',
// //     'fieldArea',
// //     'targetPest',
// //     'chemicalName',
// //     'dosage',
// //     'sprayingDate',
// //     'sprayingMethod',
// //     'weatherCondition',
// //   ],
// //   SOWING: [
// //     'cropName',
// //     'row',
// //     'fieldArea',
// //     'seedUnit',
// //     'seedVariety',
// //     'seedQuantity',
// //     'sowingDate',
// //     'sowingMethod',
// //     'seedTreatment',
// //     'soilCondition',
// //     'weatherCondition',
// //     'spacingBetweenRows',
// //     'spacingBetweenPlants',
// //   ],
// //   YIELD: [
// //     'cropName',
// //     'row',
// //     'fieldArea',
// //     'yieldUnit',
// //     'harvestDate',
// //     'qualityGrade',
// //     'harvestMethod',
// //     'yieldQuantity',
// //     'moistureContent',
// //   ],
// //   FUEL: [
// //     'unit',
// //     'fuelType',
// //     'quantity',
// //     'driverName',
// //     'vehicleName',
// //     'vehicleNumber',
// //     'fuelDate',
// //   ],
// // };

// // // Helper function to format column headers
// // const formatColumnHeader = (key) => {
// //   return key
// //     .replace(/([A-Z])/g, ' $1')
// //     .replace(/^./, (str) => str.toUpperCase())
// //     .replace('No Of', 'No. of')
// //     .trim();
// // };

// // export default function ReportFilter({
// //   filters,
// //   setFilters,
// //   onApply,
// //   onReset,
// //   employees,
// //   supervisors,
// //   valves,
// //   vehicles,
// // }) {
// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setFilters({ ...filters, [name]: value });
// //   };

// //   const handleSelectChange = (key, value) => {
// //     const newFilters = { ...filters, [key]: value === 'all' ? '' : value };
// //     if (key === 'taskType') {
// //       newFilters.viewColumns = taskTypeColumns[value] || [];
// //       // Reset valve/crop or vehicle fields when taskType changes
// //       newFilters.valveName = '';
// //       newFilters.cropName = '';
// //       newFilters.vehicleName = '';
// //       newFilters.vehicleNumber = '';
// //     } else if (key === 'valveName') {
// //       // Reset cropName when valveName changes
// //       newFilters.cropName = '';
// //     } else if (key === 'vehicleName') {
// //       // Reset vehicleNumber when vehicleName changes
// //       newFilters.vehicleNumber = '';
// //     }
// //     setFilters(newFilters);
// //   };

// //   const handleViewColumnsChange = (selectedOptions) => {
// //     const selectedValues = selectedOptions
// //       ? selectedOptions.map((option) => option.value)
// //       : [];
// //     setFilters({ ...filters, viewColumns: selectedValues });
// //   };

// //   const creatorOptions = [
// //     { id: '', name: 'All' },
// //     ...employees.filter((e) => e.role === 'MANAGER' || e.role === 'SUPERVISOR'),
// //   ];

// //   // Valve options
// //   const valveOptions = useMemo(() => [
// //     { value: '', label: 'All' },
// //     ...valves
// //       .filter((item) => item.category === 'Valve')
// //       .map((item) => ({
// //         value: item.value,
// //         label: item.value,
// //         details: item.details,
// //       })),
// //   ], [valves]);

// //   // Crop options based on selected valve
// //   const cropOptions = useMemo(() => {
// //     if (!filters.valveName || filters.taskType === 'FUEL') {
// //       // If no valve selected or task is FUEL, return all crops across all valves
// //       const cropSet = new Set();
// //       valves
// //         .filter((item) => item.category === 'Valve')
// //         .forEach((item) => {
// //           try {
// //             const details = JSON.parse(item.details || '{}');
// //             Object.keys(details).forEach((crop) => cropSet.add(crop));
// //           } catch (e) {
// //             console.error('Error parsing valve details:', e);
// //           }
// //         });
// //       return [
// //         { value: '', label: 'All' },
// //         ...Array.from(cropSet).map((crop) => ({
// //           value: crop,
// //           label: crop,
// //         })),
// //       ];
// //     }
// //     // If valve is selected, return crops for that valve
// //     const selectedValve = valves.find(
// //       (item) => item.category === 'Valve' && item.value === filters.valveName
// //     );
// //     if (!selectedValve) return [{ value: '', label: 'All' }];
// //     try {
// //       const details = JSON.parse(selectedValve.details || '{}');
// //       return [
// //         { value: '', label: 'All' },
// //         ...Object.keys(details).map((crop) => ({
// //           value: crop,
// //           label: crop,
// //         })),
// //       ];
// //     } catch (e) {
// //       console.error('Error parsing valve details:', e);
// //       return [{ value: '', label: 'All' }];
// //     }
// //   }, [valves, filters.valveName, filters.taskType]);

// //   // Vehicle options
// //   const vehicleOptions = useMemo(() => {
// //     // Handle empty or error response
// //     if (!vehicles || typeof vehicles === 'string' || vehicles.length === 0) {
// //       return [{ value: '', label: 'All' }];
// //     }
// //     return [
// //       { value: '', label: 'All' },
// //       ...vehicles
// //         .filter((item) => item.category === 'Vehicle')
// //         .map((item) => ({
// //           value: item.value,
// //           label: item.value,
// //           details: item.details,
// //         })),
// //     ];
// //   }, [vehicles]);

// //   // Vehicle number options based on selected vehicle
// //   const vehicleNumberOptions = useMemo(() => {
// //     // Handle empty or error response
// //     if (!vehicles || typeof vehicles === 'string' || vehicles.length === 0) {
// //       return [{ value: '', label: 'All' }];
// //     }
// //     if (!filters.vehicleName) {
// //       // If no vehicle selected, return all vehicle numbers across all vehicles
// //       const numberSet = new Set();
// //       vehicles
// //         .filter((item) => item.category === 'Vehicle')
// //         .forEach((item) => {
// //           try {
// //             const details = JSON.parse(item.details || '{}');
// //             Object.keys(details).forEach((number) => numberSet.add(number));
// //           } catch (e) {
// //             console.error('Error parsing vehicle details:', e);
// //           }
// //         });
// //       return [
// //         { value: '', label: 'All' },
// //         ...Array.from(numberSet).map((number) => ({
// //           value: number,
// //           label: number,
// //         })),
// //       ];
// //     }
// //     // If vehicle is selected, return its vehicle numbers
// //     const selectedVehicle = vehicles.find(
// //       (item) => item.category === 'Vehicle' && item.value === filters.vehicleName
// //     );
// //     if (!selectedVehicle) return [{ value: '', label: 'All' }];
// //     try {
// //       const details = JSON.parse(selectedVehicle.details || '{}');
// //       return [
// //         { value: '', label: 'All' },
// //         ...Object.keys(details).map((number) => ({
// //           value: number,
// //           label: number,
// //         })),
// //       ];
// //     } catch (e) {
// //       console.error('Error parsing vehicle details:', e);
// //       return [{ value: '', label: 'All' }];
// //     }
// //   }, [vehicles, filters.vehicleName]);

// //   const availableColumns = filters.taskType
// //     ? [{ value: 'all', label: 'All' }, ...taskTypeColumns[filters.taskType].map((key) => ({
// //         value: key,
// //         label: formatColumnHeader(key),
// //       }))]
// //     : [];

// //   return (
// //     <div className="space-y-4 w-full">
// //       <div className="flex flex-wrap gap-4">
// //         {/* Created By */}
// //         <div className="flex flex-col min-w-[100px]">
// //           <label htmlFor="createdBy" className="text-sm font-medium">
// //             Created By
// //           </label>
// //           <ShadcnSelect
// //             value={filters.createdBy || 'all'}
// //             onValueChange={(val) => handleSelectChange('createdBy', val)}
// //           >
// //             <SelectTrigger id="createdBy" className="min-w-[100px]">
// //               <SelectValue placeholder="Select Creator" />
// //             </SelectTrigger>
// //             <SelectContent>
// //               {creatorOptions.map((emp) => (
// //                 <SelectItem key={emp.id || 'all'} value={emp.id || 'all'}>
// //                   {emp.name}
// //                 </SelectItem>
// //               ))}
// //             </SelectContent>
// //           </ShadcnSelect>
// //         </div>
// //         {/* Assigned To */}
// //         {filters.createdBy &&
// //           employees.find((e) => e.id === Number(filters.createdBy))?.role === 'MANAGER' &&
// //           supervisors.length > 0 && (
// //             <div className="flex flex-col min-w-[100px]">
// //               <label htmlFor="assignedTo" className="text-sm font-medium">
// //                 Assigned To
// //               </label>
// //               <ShadcnSelect
// //                 value={filters.assignedTo || 'all'}
// //                 onValueChange={(val) => handleSelectChange('assignedTo', val)}
// //               >
// //                 <SelectTrigger id="assignedTo" className="min-w-[100px]">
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
// //               </ShadcnSelect>
// //             </div>
// //           )}
// //         {/* Status */}
// //         <div className="flex flex-col min-w-[100px]">
// //           <label htmlFor="status" className="text-sm font-medium">
// //             Status
// //           </label>
// //           <ShadcnSelect
// //             value={filters.status || 'all'}
// //             onValueChange={(val) => handleSelectChange('status', val)}
// //           >
// //             <SelectTrigger id="status" className="min-w-[100px]">
// //               <SelectValue placeholder="Select Status" />
// //             </SelectTrigger>
// //             <SelectContent>
// //               <SelectItem value="all">All</SelectItem>
// //               <SelectItem value="approved">APPROVED</SelectItem>
// //               <SelectItem value="rejected">REJECTED</SelectItem>
// //               <SelectItem value="implemented">IMPLEMENTED</SelectItem>
// //               <SelectItem value="submitted">SUBMITTED</SelectItem>
// //             </SelectContent>
// //           </ShadcnSelect>
// //         </div>
// //         {/* Task Type */}
// //         <div className="flex flex-col min-w-[100px]">
// //           <label htmlFor="taskType" className="text-sm font-medium">
// //             Task Type
// //           </label>
// //           <ShadcnSelect
// //             value={filters.taskType || ''}
// //             onValueChange={(val) => handleSelectChange('taskType', val)}
// //           >
// //             <SelectTrigger id="taskType" className="min-w-[100px]">
// //               <SelectValue placeholder="Select Task Type" />
// //             </SelectTrigger>
// //             <SelectContent>
// //               {['SCOUTING', 'FUEL', 'YIELD', 'SPRAYING', 'SOWING'].map((type) => (
// //                 <SelectItem key={type} value={type}>
// //                   {type}
// //                 </SelectItem>
// //               ))}
// //             </SelectContent>
// //           </ShadcnSelect>
// //         </div>
// //         {/* Conditional Dropdowns */}
// //         {filters.taskType && (
// //           <>
// //             {filters.taskType !== 'FUEL' ? (
// //               <>
// //                 {/* Valve Name */}
// //                 <div className="flex flex-col min-w-[100px]">
// //                   <label htmlFor="valveName" className="text-sm font-medium">
// //                     Valve Name
// //                   </label>
// //                   <ShadcnSelect
// //                     value={filters.valveName || 'all'}
// //                     onValueChange={(val) => handleSelectChange('valveName', val)}
// //                   >
// //                     <SelectTrigger id="valveName" className="min-w-[100px]">
// //                       <SelectValue placeholder="Select Valve" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {valveOptions.map((valve) => (
// //                         <SelectItem key={valve.value || 'all'} value={valve.value || 'all'}>
// //                           {valve.label}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </ShadcnSelect>
// //                 </div>
// //                 {/* Crop Name */}
// //                 <div className="flex flex-col min-w-[100px]">
// //                   <label htmlFor="cropName" className="text-sm font-medium">
// //                     Crop Name
// //                   </label>
// //                   <ShadcnSelect
// //                     value={filters.cropName || 'all'}
// //                     onValueChange={(val) => handleSelectChange('cropName', val)}
// //                   >
// //                     <SelectTrigger id="cropName" className="min-w-[100px]">
// //                       <SelectValue placeholder="Select Crop" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {cropOptions.map((crop) => (
// //                         <SelectItem key={crop.value || 'all'} value={crop.value || 'all'}>
// //                           {crop.label}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </ShadcnSelect>
// //                 </div>
// //               </>
// //             ) : (
// //               <>
// //                 {/* Vehicle Name */}
// //                 <div className="flex flex-col min-w-[100px]">
// //                   <label htmlFor="vehicleName" className="text-sm font-medium">
// //                     Vehicle Name
// //                   </label>
// //                   <ShadcnSelect
// //                     value={filters.vehicleName || 'all'}
// //                     onValueChange={(val) => handleSelectChange('vehicleName', val)}
// //                   >
// //                     <SelectTrigger id="vehicleName" className="min-w-[100px]">
// //                       <SelectValue placeholder="Select Vehicle" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {vehicleOptions.map((vehicle) => (
// //                         <SelectItem key={vehicle.value || 'all'} value={vehicle.value || 'all'}>
// //                           {vehicle.label}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </ShadcnSelect>
// //                 </div>
// //                 {/* Vehicle Number */}
// //                 <div className="flex flex-col min-w-[100px]">
// //                   <label htmlFor="vehicleNumber" className="text-sm font-medium">
// //                     Vehicle Number
// //                   </label>
// //                   <ShadcnSelect
// //                     value={filters.vehicleNumber || 'all'}
// //                     onValueChange={(val) => handleSelectChange('vehicleNumber', val)}
// //                   >
// //                     <SelectTrigger id="vehicleNumber" className="min-w-[100px]">
// //                       <SelectValue placeholder="Select Vehicle Number" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {vehicleNumberOptions.map((number) => (
// //                         <SelectItem key={number.value || 'all'} value={number.value || 'all'}>
// //                           {number.label}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </ShadcnSelect>
// //                 </div>
// //               </>
// //             )}
// //           </>
// //         )}
// //         {/* View Columns */}
// //         {filters.taskType && (
// //           <div className="flex flex-col min-w-[150px]">
// //             <label htmlFor="viewColumns" className="text-sm font-medium">
// //               View Columns
// //             </label>
// //             <Select
// //               isMulti
// //               options={availableColumns}
// //               value={availableColumns.filter((option) =>
// //                 filters.viewColumns.includes(option.value)
// //               )}
// //               onChange={handleViewColumnsChange}
// //               className="basic-multi-select text-sm font-medium"
// //               classNamePrefix="select"
// //               placeholder="Select Columns"
// //               isDisabled={!filters.taskType}
// //               styles={{
// //                 control: (provided) => ({
// //                   ...provided,
// //                   backgroundColor: '#f1f1f1',
// //                   borderRadius: '8px',
// //                   border: '1px solid #d1d5db',
// //                   boxShadow: 'none',
// //                   minHeight: '38px',
// //                   '&:hover': {
// //                     borderColor: '#9ca3af',
// //                   },
// //                 }),
// //                 menu: (provided) => ({
// //                   ...provided,
// //                   borderRadius: '4px',
// //                   border: '1px solid #d1d5db',
// //                   boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
// //                 }),
// //                 option: (provided, state) => ({
// //                   ...provided,
// //                   backgroundColor: state.isSelected ? '#e5e7eb' : 'white',
// //                   color: state.isSelected ? 'black' : 'inherit',
// //                   '&:hover': {
// //                     backgroundColor: '#f3f4f6',
// //                   },
// //                 }),
// //                 multiValue: (provided) => ({
// //                   ...provided,
// //                   backgroundColor: '#e5e7eb',
// //                   borderRadius: '4px',
// //                 }),
// //                 multiValueLabel: (provided) => ({
// //                   ...provided,
// //                   color: 'black',
// //                 }),
// //                 multiValueRemove: (provided) => ({
// //                   ...provided,
// //                   color: '#9ca3af',
// //                   '&:hover': {
// //                     backgroundColor: '#d1d5db',
// //                     color: 'black',
// //                   },
// //                 }),
// //               }}
// //             />
// //           </div>
// //         )}
// //         {/* Date Filters */}
// //         {[
// //           ['createdAfter', 'Created After'],
// //           ['createdBefore', 'Created Before'],
// //           ['updatedAfter', 'Updated After'],
// //           ['updatedBefore', 'Updated Before'],
// //         ].map(([name, label]) => (
// //           <div key={name} className="flex flex-col min-w-[100px]">
// //             <label htmlFor={name} className="text-sm font-medium">
// //               {label}
// //             </label>
// //             <Input
// //               id={name}
// //               name={name}
// //               type="date"
// //               value={filters[name] || ''}
// //               onChange={handleInputChange}
// //             />
// //           </div>
// //         ))}
// //       </div>
// //       <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
// //         <Button onClick={onReset} className="w-full sm:w-auto bg-orange-400 hover:bg-orange-600">
// //           Reset
// //         </Button>
// //         <Button onClick={onApply} className="w-full sm:w-auto">
// //           Apply Filter
// //         </Button>
// //       </div>
// //     </div>
// //   );
// // }




import React, { useMemo } from 'react';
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

// Helper function to format column headers
const formatColumnHeader = (key) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .replace('No Of', 'No. of')
    .trim();
};

// Reusable Select component for searchable dropdown
function CustomSelect({ options, value, onChange, placeholder, label, id, isSearchable = true }) {
  return (
    <div className="flex flex-col min-w-[100px]">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Select
        options={options}
        value={options.find((option) => option.value === value) || null}
        onChange={(selected) => onChange(selected ? selected.value : '')}
        placeholder={placeholder}
        isSearchable={isSearchable}
        className="text-sm font-medium"
        classNamePrefix="select"
        id={id}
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
            zIndex: 50,
          }),
          option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? '#e5e7eb' : 'white',
            color: state.isSelected ? 'black' : 'inherit',
            '&:hover': {
              backgroundColor: '#f3f4f6',
            },
          }),
          singleValue: (provided) => ({
            ...provided,
            color: 'black',
          }),
          placeholder: (provided) => ({
            ...provided,
            color: '#9ca3af',
          }),
        }}
      />
    </div>
  );
}

export default function ReportFilter({
  filters,
  setFilters,
  onApply,
  onReset,
  employees,
  supervisors,
  valves,
  vehicles,
}) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSelectChange = (key, value) => {
    const newFilters = { ...filters, [key]: value === 'all' ? '' : value };
    if (key === 'taskType') {
      newFilters.viewColumns = taskTypeColumns[value] || [];
      newFilters.valveName = '';
      newFilters.cropName = '';
      newFilters.vehicleName = '';
      newFilters.vehicleNumber = '';
    } else if (key === 'valveName') {
      newFilters.cropName = '';
    } else if (key === 'vehicleName') {
      newFilters.vehicleNumber = '';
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
  ].map((emp) => ({ value: emp.id || 'all', label: emp.name }));

  // Valve options
  const valveOptions = useMemo(() => [
    { value: '', label: 'All' },
    ...valves
      .filter((item) => item.category === 'Valve')
      .map((item) => ({
        value: item.value,
        label: item.value,
        details: item.details,
      })),
  ], [valves]);

  // Crop options based on selected valve
  const cropOptions = useMemo(() => {
    if (!filters.valveName || filters.taskType === 'FUEL') {
      const cropSet = new Set();
      valves
        .filter((item) => item.category === 'Valve')
        .forEach((item) => {
          try {
            const details = JSON.parse(item.details || '{}');
            Object.keys(details).forEach((crop) => cropSet.add(crop));
          } catch (e) {
            console.error('Error parsing valve details:', e);
          }
        });
      return [
        { value: '', label: 'All' },
        ...Array.from(cropSet).map((crop) => ({
          value: crop,
          label: crop,
        })),
      ];
    }
    const selectedValve = valves.find(
      (item) => item.category === 'Valve' && item.value === filters.valveName
    );
    if (!selectedValve) return [{ value: '', label: 'All' }];
    try {
      const details = JSON.parse(selectedValve.details || '{}');
      return [
        { value: '', label: 'All' },
        ...Object.keys(details).map((crop) => ({
          value: crop,
          label: crop,
        })),
      ];
    } catch (e) {
      console.error('Error parsing valve details:', e);
      return [{ value: '', label: 'All' }];
    }
  }, [valves, filters.valveName, filters.taskType]);

  // Vehicle options
  const vehicleOptions = useMemo(() => {
    if (!vehicles || typeof vehicles === 'string' || vehicles.length === 0) {
      return [{ value: '', label: 'All' }];
    }
    return [
      { value: '', label: 'All' },
      ...vehicles
        .filter((item) => item.category === 'Vehicle')
        .map((item) => ({
          value: item.value,
          label: item.value,
          details: item.details,
        })),
    ];
  }, [vehicles]);

  // Vehicle number options based on selected vehicle
  const vehicleNumberOptions = useMemo(() => {
    if (!vehicles || typeof vehicles === 'string' || vehicles.length === 0) {
      return [{ value: '', label: 'All' }];
    }
    if (!filters.vehicleName) {
      const numberSet = new Set();
      vehicles
        .filter((item) => item.category === 'Vehicle')
        .forEach((item) => {
          try {
            const details = JSON.parse(item.details || '{}');
            Object.keys(details).forEach((number) => numberSet.add(number));
          } catch (e) {
            console.error('Error parsing vehicle details:', e);
          }
        });
      return [
        { value: '', label: 'All' },
        ...Array.from(numberSet).map((number) => ({
          value: number,
          label: number,
        })),
      ];
    }
    const selectedVehicle = vehicles.find(
      (item) => item.category === 'Vehicle' && item.value === filters.vehicleName
    );
    if (!selectedVehicle) return [{ value: '', label: 'All' }];
    try {
      const details = JSON.parse(selectedVehicle.details || '{}');
      return [
        { value: '', label: 'All' },
        ...Object.keys(details).map((number) => ({
          value: number,
          label: number,
        })),
      ];
    } catch (e) {
      console.error('Error parsing vehicle details:', e);
      return [{ value: '', label: 'All' }];
    }
  }, [vehicles, filters.vehicleName]);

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
                <SelectItem key={emp.value || 'all'} value={emp.value}>
                  {emp.label}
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
        {/* Conditional Dropdowns */}
        {filters.taskType && (
          <>
            {filters.taskType !== 'FUEL' ? (
              <>
                {/* Valve Name */}
                <CustomSelect
                  options={valveOptions}
                  value={filters.valveName || 'all'}
                  onChange={(val) => handleSelectChange('valveName', val)}
                  placeholder="Select Valve"
                  label="Valve Name"
                  id="valveName"
                />
                {/* Crop Name */}
                <CustomSelect
                  options={cropOptions}
                  value={filters.cropName || 'all'}
                  onChange={(val) => handleSelectChange('cropName', val)}
                  placeholder="Select Crop"
                  label="Crop Name"
                  id="cropName"
                />
              </>
            ) : (
              <>
                {/* Vehicle Name */}
                <CustomSelect
                  options={vehicleOptions}
                  value={filters.vehicleName || 'all'}
                  onChange={(val) => handleSelectChange('vehicleName', val)}
                  placeholder="Select Vehicle"
                  label="Vehicle Name"
                  id="vehicleName"
                />
                {/* Vehicle Number */}
                <CustomSelect
                  options={vehicleNumberOptions}
                  value={filters.vehicleNumber || 'all'}
                  onChange={(val) => handleSelectChange('vehicleNumber', val)}
                  placeholder="Select Vehicle Number"
                  label="Vehicle Number"
                  id="vehicleNumber"
                />
              </>
            )}
          </>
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
                  zIndex: 50,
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