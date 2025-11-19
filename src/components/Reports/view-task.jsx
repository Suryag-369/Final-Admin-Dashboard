import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, User, ChevronDown, X, Check, X as XIcon, AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

// Simplified ViewTask with floating navigation
export default function ViewTask({ task, open, onClose, onStatusUpdate, onNavigate, hasNext, hasPrev }) {
  const [fullscreenImage, setFullscreenImage] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentTask, setCurrentTask] = useState(task);
  const [confirmModal, setConfirmModal] = useState({ open: false, action: null, title: '', description: '' });

  const BASE_URL = import.meta.env.VITE_REST_API_BASE_URL;
  const accessToken = localStorage.getItem('accessToken');

  // Update local task when prop changes
  React.useEffect(() => {
    setCurrentTask(task);
  }, [task]);

  if (!currentTask) return null;

  let images = [];
  let details = {};
  let implementations = [];

  try {
    images =
      currentTask.imagesJson && currentTask.imagesJson !== "null" && currentTask.imagesJson !== "[]"
        ? JSON.parse(currentTask.imagesJson)
        : [];
  } catch (e) {
    console.error("Failed to parse imagesJson:", e);
    images = [];
  }

  try {
    details =
      currentTask.detailsJson && currentTask.detailsJson !== "null" && currentTask.detailsJson !== "{}"
        ? JSON.parse(currentTask.detailsJson)
        : {};
  } catch (e) {
    console.error("Failed to parse detailsJson:", e);
    details = {};
  }

  try {
    implementations =
      currentTask.implementationJson && currentTask.implementationJson !== "null" && currentTask.implementationJson !== "[]" && currentTask.implementationJson !== "{}"
        ? JSON.parse(currentTask.implementationJson)
        : [];
  } catch (e) {
    console.error("Failed to parse implementationJson:", e);
    implementations = [];
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const formatKey = (key) =>
    key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase());

  const updateTaskStatus = async (newStatus) => {
    if (!currentTask?.id) return;
    
    setIsUpdating(true);
    try {
      const response = await fetch(`${BASE_URL}/api/tasks/${currentTask.id}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: newStatus
        })
      });

      if (response.ok) {
        const updatedTask = await response.json();
        
        // Update local task state with the response data
        setCurrentTask(updatedTask);
        
        // Call the callback to refresh the task list in parent
        if (onStatusUpdate) {
          onStatusUpdate(updatedTask);
        }
        
        // Close confirmation modal
        setConfirmModal({ open: false, action: null, title: '', description: '' });
      } else {
        console.error('Failed to update task status');
        alert('Failed to update task status');
      }
    } catch (error) {
      console.error('Error updating task status:', error);
      alert('Error updating task status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleApproveClick = () => {
    setConfirmModal({
      open: true,
      action: 'approve',
      title: 'Approve Task',
      description: 'Are you sure you want to approve this task? This action cannot be undone.'
    });
  };

  const handleRejectClick = () => {
    setConfirmModal({
      open: true,
      action: 'reject',
      title: 'Reject Task',
      description: 'Are you sure you want to reject this task? This action cannot be undone.'
    });
  };

  const handleConfirmAction = () => {
    if (confirmModal.action === 'approve') {
      updateTaskStatus('approved');
    } else if (confirmModal.action === 'reject') {
      updateTaskStatus('rejected');
    }
  };

  const handleCancelAction = () => {
    setConfirmModal({ open: false, action: null, title: '', description: '' });
  };

  // Simple navigation handlers
  const handleNext = () => {
    if (hasNext) {
      onNavigate('next');
    }
  };

  const handlePrev = () => {
    if (hasPrev) {
      onNavigate('prev');
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
        <DialogContent
          aria-describedby="task-dialog-desc"
          className="
            fixed z-50 left-1/2 top-1/2 
            -translate-x-1/2 -translate-y-1/2
            max-w-4xl w-full bg-gray-50 p-0 
            rounded-lg shadow-lg 
            max-h-[90vh] overflow-hidden
          "
        >

          {/* ---------- FLOATING NAV BUTTONS ---------- */}
          <button
            onClick={handlePrev}
            disabled={!hasPrev}
            className={`absolute top-1/2 -translate-y-1/2 z-60
              h-12 w-12 flex items-center justify-center rounded-full shadow-lg transition-all
              ${hasPrev 
                ? "bg-white/90 hover:bg-white text-gray-700 hover:scale-110 border border-gray-200"
                : "bg-white/50 text-gray-400 cursor-not-allowed"
              }`}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            disabled={!hasNext}
            className={`absolute right-4 top-1/2 -translate-y-1/2 z-60
              h-12 w-12 flex items-center justify-center rounded-full shadow-lg transition-all
              ${hasNext 
                ? "bg-white/90 hover:bg-white text-gray-700 hover:scale-110 border border-gray-200"
                : "bg-white/50 text-gray-400 cursor-not-allowed"
              }`}
          >
            <ArrowRight className="w-6 h-6" />
          </button>

          {/* ---------- ACCESSIBILITY DESCRIPTION (fixes warning) ---------- */}
          <div id="task-dialog-desc" className="sr-only">
            Task details modal dialog
          </div>

          {/* ---------- SCROLLABLE CONTENT AREA ---------- */}
          <div className="max-h-[85vh] overflow-y-auto">

            {/* ---------- STICKY HEADER ---------- */}
            <div className="bg-white px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-30">
              <div className="flex items-center">
                <button onClick={onClose} className="lg:hidden">
                  <ArrowLeft className="w-6 h-6 text-gray-600 mr-3" />
                </button>
                <DialogTitle className="text-lg font-semibold text-gray-800">
                  Task Details
                </DialogTitle>
              </div>

              <button onClick={onClose} className="hidden lg:block">
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>


            {/* ---------- MAIN CONTENT ---------- */}
            <div className="p-4 space-y-4 px-6">

              {/* ========== MAIN IMAGE ========== */}
              {images.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="relative">
                    <img
                      src={images[0]}
                      alt="Main task image"
                      className="w-full h-48 lg:h-64 object-cover cursor-pointer"
                      onClick={() => setFullscreenImage(images[0])}
                    />

                    {images.length > 1 && (
                      <div className="absolute bottom-4 left-4 flex space-x-2">
                        {images.slice(0, 4).map((_, index) => (
                          <div
                            key={index}
                            className={`w-2 h-2 rounded-full ${
                              index === 0 ? "bg-white" : "bg-white/50"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {images.length > 1 && (
                    <div className="p-4">
                      <div className="grid grid-cols-4 lg:grid-cols-6 gap-2">
                        {images.map((url, idx) => (
                          <img
                            key={idx}
                            src={url}
                            alt={`task-image-${idx + 1}`}
                            className="w-full h-16 lg:h-20 object-cover rounded-lg cursor-pointer hover:scale-105 transition"
                            onClick={() => setFullscreenImage(url)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ========== DESCRIPTION ========== */}
              {currentTask.description && (
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {showMore
                      ? currentTask.description
                      : currentTask.description.length > 150
                      ? currentTask.description.substring(0, 150) + "..."
                      : currentTask.description
                    }
                  </p>

                  {currentTask.description.length > 150 && (
                    <button
                      onClick={() => setShowMore(!showMore)}
                      className="text-green-600 text-sm font-medium mt-2 flex items-center"
                    >
                      {showMore ? "Show Less" : "Show More"}
                      <ChevronDown
                        className={`w-4 h-4 ml-1 transition-transform ${
                          showMore ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
              )}

              {/* ========== BASIC INFO ========== */}
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">Basic Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Type:</span>
                    <span className="font-medium text-gray-900">{currentTask.taskType}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Status:</span>
                    <span
                      className={`font-medium px-2 py-1 rounded-full text-xs ${
                        currentTask.status === "approved" ? "bg-yellow-100 text-yellow-800" :
                        currentTask.status === "rejected" ? "bg-red-100 text-red-800" :
                        currentTask.status === "implemented" ? "bg-blue-100 text-blue-800" :
                        currentTask.status === "submitted" ? "bg-green-100 text-green-800" :
                        "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {currentTask.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Created At:</span>
                    <span className="font-medium text-gray-900">{currentTask.createdAt}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Updated At:</span>
                    <span className="font-medium text-gray-900">{currentTask.updatedAt}</span>
                  </div>
                </div>
              </div>

              {/* ========== CREATED/ASSIGNED ========== */}
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center mb-2">
                  <User className="w-4 h-4 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">
                    Created by: <span className="font-medium">{currentTask.createdBy}</span>
                  </span>
                </div>

                {currentTask.assignedTo && (
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">
                      Assigned to: <span className="font-medium">{currentTask.assignedTo}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* ========== TASK DETAILS ========== */}
              {Object.keys(details).length > 0 && (
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    {currentTask.taskType} Details
                  </h3>

                  <div className="space-y-3">
                    {Object.entries(details).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">{key}:</span>
                        <span className="font-medium text-gray-900">{value || "N/A"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========== IMPLEMENTATIONS ========== */}
              {implementations.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Implementation</h3>

                  {implementations.map((impl, idx) => (
                    <div key={idx} className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-green-800">
                          {currentTask.assignedTo || "Implementation"}
                        </span>
                        <span className="text-xs text-green-600">{formatDate(impl.timestamp)}</span>
                      </div>

                      <p className="text-sm text-green-700 mb-3">{impl.text}</p>

                      {impl.imageUrls?.length > 0 && (
                        <div className="grid grid-cols-4 lg:grid-cols-6 gap-2">
                          {impl.imageUrls.map((url, index) => (
                            <img
                              key={index}
                              src={url}
                              className="w-full h-16 lg:h-20 object-cover rounded-lg cursor-pointer hover:scale-105 transition"
                              onClick={() => setFullscreenImage(url)}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* ========== STICKY BOTTOM ACTIONS ========== */}
            {currentTask.status === "submitted" && (
              <div className="bg-white p-4 rounded-b-lg border-t sticky bottom-0 z-40">
                <div className="flex justify-end space-x-3">
                  <Button
                    onClick={handleRejectClick}
                    disabled={isUpdating}
                    variant="outline"
                    className="flex items-center px-4 py-2 border-red-500 text-red-500 hover:bg-red-50"
                  >
                    <XIcon className="w-4 h-4 mr-2" />
                    {isUpdating ? "Updating..." : "Reject"}
                  </Button>

                  <Button
                    onClick={handleApproveClick}
                    disabled={isUpdating}
                    className="flex items-center px-4 py-2 bg-green-500 text-white hover:bg-green-600"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    {isUpdating ? "Updating..." : "Approve"}
                  </Button>
                </div>
              </div>
            )}

          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Modal */}
      <Dialog open={confirmModal.open} onOpenChange={handleCancelAction}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              <DialogTitle>{confirmModal.title}</DialogTitle>
            </div>
            <DialogDescription className="pt-2">
              {confirmModal.description}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex space-x-2 justify-end">
            <Button
              variant="outline"
              onClick={handleCancelAction}
              disabled={isUpdating}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAction}
              disabled={isUpdating}
              className={
                confirmModal.action === "reject"
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-green-500 hover:bg-green-600"
              }
            >
              {isUpdating
                ? "Updating..."
                : confirmModal.action === "reject"
                ? "Reject"
                : "Approve"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Fullscreen Preview */}
      {fullscreenImage && (
        <Dialog open={true} onOpenChange={() => setFullscreenImage(null)}>
          <DialogContent className="max-w-6xl bg-black p-0 flex items-center justify-center">
            <img
              src={fullscreenImage}
              alt="Fullscreen"
              className="max-w-full max-h-[90vh] rounded cursor-pointer"
              onClick={() => setFullscreenImage(null)}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}