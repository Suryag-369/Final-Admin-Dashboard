// import React, { useState } from 'react';
// import * as XLSX from 'xlsx';
// import jsPDF from 'jspdf';
// import autoTable from 'jspdf-autotable';
// import { Button } from '@/components/ui/button';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from '@/components/ui/dialog';
// import { Loader2 } from 'lucide-react';
// import axios from 'axios';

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

// export default function DownloadButton({ data, filters }) {
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [downloadType, setDownloadType] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const accessToken = localStorage.getItem('accessToken');
//   const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;

//   const getFileName = (prefix, ext) => {
//     const today = new Date();
//     const dateStr = today.toISOString().split('T')[0];
//     return `${prefix}_${dateStr}.${ext}`;
//   };

//   const exportToExcel = (tasks) => {
//     const dynamicColumns = filters.viewColumns.includes('all')
//       ? taskTypeColumns[filters.taskType] || []
//       : filters.viewColumns;

//     const exportData = tasks.map((task) => {
//       let details = {};
//       try {
//         details = JSON.parse(task.detailsJson || '{}');
//       } catch (e) {
//         console.error('Error parsing detailsJson:', e);
//       }
//       const row = {
//         // ID: task.id,
//         Type: task.taskType,
//         Description: task.description,
//         Status: task.status,
//         ...dynamicColumns.reduce((acc, col) => {
//           acc[formatColumnHeader(col)] = details[col] || '';
//           return acc;
//         }, {}),
//         'Created By': task.createdBy,
//         'Assigned To': task.assignedTo || '-',
//         'Created At': task.createdAt?.split(' ')[0] || '-',
//         'Updated At': task.updatedAt?.split(' ')[0] || '-',
//       };
//       return row;
//     });

//     const worksheet = XLSX.utils.json_to_sheet(exportData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, 'Tasks');
//     XLSX.writeFile(workbook, getFileName('tasks', 'xlsx'));
//   };
//   const truncate = (str, max = 30) =>
//   typeof str === 'string' && str.length > max ? str.slice(0, max) + '…' : str;


// //working
// const exportToPDF = async (tasks) => {
//   const doc = new jsPDF({
//     orientation: 'landscape',
//     unit: 'mm',
//     format: 'a4',
//     putOnlyUsedFonts: true,
//   });

//   // Logo + Company Header
// const logoUrl = '/kapilAgroLogo.png';
//   const loadImage = () => {
//     return new Promise((resolve) => {
//       const img = new Image();
//       img.crossOrigin = 'Anonymous';
//       img.src = logoUrl;
//       img.onload = () => resolve(img);
//       img.onerror = () => {
//         console.error('Failed to load logo');
//         resolve(null); // Fallback to null if image fails to load
//       };
//     });
//   };

//   const img = await loadImage();

//   const addHeader = () => {
//     if (doc.internal.getCurrentPageInfo().pageNumber === 1) {
//       if (img) {
//         doc.addImage(img, 'PNG', 10, 10, 30, 20);
//       } else {
//         doc.setFont('Helvetica', 'normal');
//         doc.setFontSize(9);
//         doc.text('Logo Placeholder', 10, 15);
//       }

//       doc.setFont('Helvetica', 'bold');
//       doc.setFontSize(14);
//       doc.text('KAPIL AGRO FARMS', 148, 15, { align: 'center' });
//       doc.setFont('Helvetica', 'normal');
//       doc.setFontSize(9);
//       doc.text('CIN No: U15203AP2007PTC056324', 148, 22, { align: 'center' });
//       doc.text(
//         'Sy. No. 121, Sriram Nagar Village, Moinabad Mandal, Hyderabad, Telangana, India - 500075',
//         148,
//         28,
//         { align: 'center' },
//       );
//     }
//   };

//   // Title
//   const title = filters.taskType ;
//   doc.setFont('Helvetica', 'bold');
//   doc.setFontSize(16);
//   doc.text(title, 10, 45);

//   // Get selected dynamic columns
//   const dynamicColumns = filters.viewColumns.includes('all')
//     ? taskTypeColumns[filters.taskType] || []
//     : filters.viewColumns;

//   // Header row
//   const headers = [
//     'Type',
//     'Description',
//     'Status',
//     ...dynamicColumns.map(formatColumnHeader),
//     'Created By',
//     'Assigned To',
//     'Created At',
//     'Updated At',
//   ];

//   // Body rows
//   const body = tasks.map((task) => {
//     let details = {};
//     try {
//       details = JSON.parse(task.detailsJson || '{}');
//     } catch (e) {
//       console.error('Error parsing detailsJson:', e);
//     }

//     return [
//       task.taskType,
//       truncate(task.description || '', 40),
//       task.status,
//       ...dynamicColumns.map((col) => truncate(details[col] || '', 25)),
//       task.createdBy,
//       task.assignedTo || '-',
//       task.createdAt?.split(' ')[0] || '-',
//       task.updatedAt?.split(' ')[0] || '-',
//     ];
//   });

//   // AutoTable rendering
//   autoTable(doc, {
//     startY: 55,
//     head: [headers],
//     body: body.length ? body : [['No tasks found']],
//     theme: 'striped',
//     styles: {
//       font: 'Helvetica',
//       fontSize: 8,
//       cellPadding: 2,
//       halign: 'center',
//       valign: 'middle',
//     },
//     headStyles: {
//       fillColor: [59, 130, 246],
//       textColor: [255, 255, 255],
//       fontStyle: 'bold',
//       fontSize: 9,
//     },
//     margin: { top: 50, left: 10, right: 10, bottom: 20 },
//     didDrawPage: () => {
//       addHeader();
//       doc.setFontSize(8);
//       doc.setFont('Helvetica', 'normal');
//       doc.text(
//         `Page ${doc.internal.getNumberOfPages()}`,
//         doc.internal.pageSize.getWidth() / 2,
//         200,
//         { align: 'center' },
//       );
//     },
//   });

//   // Totals & Certification
//   const finalY = doc.lastAutoTable.finalY || 55;
//   // doc.setFont('Helvetica', 'bold');
//   // doc.setFontSize(9);
//   // doc.text(`Total Records: ${tasks.length}`, 285, finalY + 10, { align: 'right' });

//   doc.setFont('Helvetica', 'normal');
//   doc.setFontSize(8);
//   doc.text(
//     'Certified that the particulars given above are true and correct',
//     285,
//     finalY + 20,
//     { align: 'right' },
//   );
//   doc.text('For KAPIL AGRO FARMS', 285, finalY + 25, { align: 'right' });
//   doc.text('Authorized Signatory', 285, finalY + 30, { align: 'right' });

//   doc.save(getFileName(filters.taskType, 'pdf'));
// };

//   const fetchAllTasks = async () => {
//     const allTasks = [];
//     let page = 0;
//     const size = 500;
//     let totalFetched = 0;
//     let totalAvailable = 0;

//     try {
//       do {
//         const payload = {
//           page,
//           size,
//           sortBy: filters.sortBy,
//           sortDirection: filters.sortDirection,
//           taskType: filters.taskType || undefined,
//           status: filters.status || undefined,
//           createdAfter: filters.createdAfter || undefined,
//           createdBefore: filters.createdBefore || undefined,
//           updatedAfter: filters.updatedAfter || undefined,
//           updatedBefore: filters.updatedBefore || undefined,
//         };

//         if (filters.createdBy) {
//           payload.createdBy = Number(filters.createdBy);
//           if (filters.assignedTo) {
//             payload.assignedTo = Number(filters.assignedTo);
//           }
//         }

//         const response = await axios.post(`${BASE_URL}/api/tasks/filter`, payload, {
//           headers: {
//             Authorization: `Bearer ${accessToken}`,
//             'Content-Type': 'application/json',
//           },
//         });

//         const tasks = response.data.tasks || [];
//         totalAvailable = response.data.totalCount || 0;

//         allTasks.push(...tasks);
//         totalFetched += tasks.length;
//         page += 1;
//       } while (totalFetched < totalAvailable);

//       return allTasks;
//     } catch (error) {
//       console.error('Error fetching all filtered tasks:', error);
//       return [];
//     }
//   };

//   const handleDownload = async (scope) => {
//     setDialogOpen(false);
//     setLoading(true);

//     const tasks = scope === 'current' ? data : await fetchAllTasks();

//     if (downloadType === 'excel') {
//       exportToExcel(tasks);
//     } else if (downloadType === 'pdf') {
//       exportToPDF(tasks);
//     }

//     setLoading(false);
//   };

//   const openDialog = (type) => {
//     setDownloadType(type);
//     setDialogOpen(true);
//   };

//   return (
//     <>
//       <div className="flex justify-end gap-2 mt-4">
//         <Button
//           onClick={() => openDialog('excel')}
//           disabled={!data || data.length === 0 || loading}
//         >
//           {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
//           Export to Excel
//         </Button>
//         <Button
//           onClick={() => openDialog('pdf')}
//           className="bg-red-600 text-white hover:bg-blue-700"
//           disabled={!data || data.length === 0 || loading}
//         >
//           {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
//           Export to PDF
//         </Button>
//       </div>

//       <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
//         <DialogContent className="max-w-md">
//           <DialogHeader>
//             <DialogTitle>Download Options</DialogTitle>
//           </DialogHeader>
//           <div className="py-4">
//             <p className="text-sm text-muted-foreground mb-4">
//               Choose whether to download the current page or all filtered tasks.
//             </p>
//             <div className="flex flex-col gap-2">
//               <Button onClick={() => handleDownload('current')}>
//                 Download Current Page
//               </Button>
//               <Button onClick={() => handleDownload('all')}>
//                 Download All Filtered Tasks
//               </Button>
//             </div>
//           </div>
//           <DialogFooter>
//             <Button
//               className="bg-red-400 text-white hover:bg-red-600"
//               onClick={() => setDialogOpen(false)}
//             >
//               Cancel
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }



import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import axios from 'axios';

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

export default function DownloadButton({ data, filters }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [downloadType, setDownloadType] = useState(null);
  const [loading, setLoading] = useState(false);
  const accessToken = localStorage.getItem('accessToken');
  const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;

  const getFileName = (ext) => {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0]; // Format: YYYY-MM-DD
    const taskType = filters.taskType ? filters.taskType.toUpperCase() : 'All ';
    return `${taskType}_Task_${dateStr}.${ext}`;
  };

  const exportToExcel = (tasks) => {
    const dynamicColumns = filters.viewColumns.includes('all')
      ? taskTypeColumns[filters.taskType] || []
      : filters.viewColumns;

    const exportData = tasks.map((task) => {
      let details = {};
      try {
        details = JSON.parse(task.detailsJson || '{}');
      } catch (e) {
        console.error('Error parsing detailsJson:', e);
      }
      const row = {
        Type: task.taskType,
        Description: task.description,
        Status: task.status,
        ...dynamicColumns.reduce((acc, col) => {
          acc[formatColumnHeader(col)] = details[col] || '';
          return acc;
        }, {}),
        'Created By': task.createdBy,
        'Assigned To': task.assignedTo || '-',
        'Created At': task.createdAt?.split(' ')[0] || '-',
        'Updated At': task.updatedAt?.split(' ')[0] || '-',
      };
      return row;
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Tasks');
    XLSX.writeFile(workbook, getFileName('xlsx'));
  };

  const truncate = (str, max = 30) =>
    typeof str === 'string' && str.length > max ? str.slice(0, max) + '…' : str;

  const exportToPDF = async (tasks) => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
      putOnlyUsedFonts: true,
    });

    // Logo + Company Header
    const logoUrl = '/kapilAgroLogo.png';
    const loadImage = () => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.src = logoUrl;
        img.onload = () => resolve(img);
        img.onerror = () => {
          console.error('Failed to load logo');
          resolve(null); // Fallback to null if image fails to load
        };
      });
    };

    const img = await loadImage();

    const addHeader = () => {
      if (doc.internal.getCurrentPageInfo().pageNumber === 1) {
        if (img) {
          doc.addImage(img, 'PNG', 10, 10, 20, 20);
        } else {
          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(9);
          doc.text('Logo Placeholder', 10, 15);
        }

        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(14);
        doc.text('KAPIL AGRO FARMS', 148, 15, { align: 'center' });
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(9);
        doc.text('CIN No: U15203AP2007PTC056324', 148, 22, { align: 'center' });
        doc.text(
          'Sy. No. 121, Sriram Nagar Village, Moinabad Mandal, Hyderabad, Telangana, India - 500075',
          148,
          28,
          { align: 'center' },
        );
      }
    };

    // Title
    const title = `${filters.taskType ? filters.taskType.charAt(0).toUpperCase() + filters.taskType.slice(1).toLowerCase() : 'All'} Tasks Report`;
    doc.setFont('Helvetica');
    doc.setFontSize(14);
    const pageWidth = doc.internal.pageSize.getWidth();
    doc.text(title, pageWidth / 2, 35, { align: 'center' });
    // Get selected dynamic columns
    const dynamicColumns = filters.viewColumns.includes('all')
      ? taskTypeColumns[filters.taskType] || []
      : filters.viewColumns;

    // Header row
    const headers = [
      'Type',
      'Description',
      'Status',
      ...dynamicColumns.map(formatColumnHeader),
      'Created By',
      'Assigned To',
      'Created At',
      'Updated At',
    ];

    // Body rows
    const body = tasks.map((task) => {
      let details = {};
      try {
        details = JSON.parse(task.detailsJson || '{}');
      } catch (e) {
        console.error('Error parsing detailsJson:', e);
      }

      return [
        task.taskType,
        truncate(task.description || '', 40),
        task.status,
        ...dynamicColumns.map((col) => truncate(details[col] || '', 25)),
        task.createdBy,
        task.assignedTo || '-',
        task.createdAt?.split(' ')[0] || '-',
        task.updatedAt?.split(' ')[0] || '-',
      ];
    });

    autoTable(doc, {
  startY: 40,
  head: [headers],
  body: body.length ? body : [['No tasks found']],
  theme: 'grid', // <--- adds full borders to all cells
  styles: {
    font: 'Helvetica',
    fontSize: 8,
    cellPadding: 2,
    halign: 'center',
    valign: 'middle',
    lineWidth: 0.1,         // Line thickness (optional)
    lineColor: [0, 0, 0],   // Border color (black)
  },
  headStyles: {
    fillColor: [59, 130, 246],
    textColor: [255, 255, 255],
    fontStyle: 'bold',
    fontSize: 9,
  },
  margin: { top: 45, left: 10, right: 10, bottom: 15 },
  didDrawPage: () => {
    addHeader();
    doc.setFontSize(8);
    doc.setFont('Helvetica', 'normal');
    doc.text(
      `Page ${doc.internal.getNumberOfPages()}`,
      doc.internal.pageSize.getWidth() / 2,
      200,
      { align: 'center' },
    );
  },
});


    // Totals & Certification
    const finalY = doc.lastAutoTable.finalY || 55;
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(
      'Certified that the particulars given above are true and correct',
      285,
      finalY + 20,
      { align: 'right' },
    );
    doc.text('For KAPIL AGRO FARMS', 285, finalY + 25, { align: 'right' });
    doc.text('Authorized Signatory', 285, finalY + 30, { align: 'right' });

    doc.save(getFileName('pdf'));
  };

  const fetchAllTasks = async () => {
    const allTasks = [];
    let page = 0;
    const size = 500;
    let totalFetched = 0;
    let totalAvailable = 0;

    try {
      do {
        const payload = {
          page,
          size,
          sortBy: filters.sortBy,
          sortDirection: filters.sortDirection,
          taskType: filters.taskType || undefined,
          status: filters.status || undefined,
          createdAfter: filters.createdAfter || undefined,
          createdBefore: filters.createdBefore || undefined,
          updatedAfter: filters.updatedAfter || undefined,
          updatedBefore: filters.updatedBefore || undefined,
        };

        if (filters.createdBy) {
          payload.createdBy = Number(filters.createdBy);
          if (filters.assignedTo) {
            payload.assignedTo = Number(filters.assignedTo);
          }
        }

        const response = await axios.post(`${BASE_URL}/api/tasks/filter`, payload, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        });

        const tasks = response.data.tasks || [];
        totalAvailable = response.data.totalCount || 0;

        allTasks.push(...tasks);
        totalFetched += tasks.length;
        page += 1;
      } while (totalFetched < totalAvailable);

      return allTasks;
    } catch (error) {
      console.error('Error fetching all filtered tasks:', error);
      return [];
    }
  };

  const handleDownload = async (scope) => {
    setDialogOpen(false);
    setLoading(true);

    const tasks = scope === 'current' ? data : await fetchAllTasks();

    if (downloadType === 'excel') {
      exportToExcel(tasks);
    } else if (downloadType === 'pdf') {
      exportToPDF(tasks);
    }

    setLoading(false);
  };

  const openDialog = (type) => {
    setDownloadType(type);
    setDialogOpen(true);
  };

  return (
    <>
      <div className="flex justify-end gap-2 mt-4">
        <Button
          onClick={() => openDialog('excel')}
          disabled={!data || data.length === 0 || loading}
        >
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Export to Excel
        </Button>
        <Button
          onClick={() => openDialog('pdf')}
          className="bg-red-600 text-white hover:bg-blue-700"
          disabled={!data || data.length === 0 || loading}
        >
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Export to PDF
        </Button>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Download Options</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground mb-4">
              Choose whether to download the current page or all filtered tasks.
            </p>
            <div className="flex flex-col gap-2">
              <Button onClick={() => handleDownload('current')}>
                Download Current Page
              </Button>
              <Button onClick={() => handleDownload('all')}>
                Download All Filtered Tasks
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button
              className="bg-red-400 text-white hover:bg-red-600"
              onClick={() => setDialogOpen(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}