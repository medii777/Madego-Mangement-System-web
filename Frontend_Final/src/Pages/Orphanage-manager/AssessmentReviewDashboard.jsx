import React, { useState, useEffect } from 'react';
import { Card, Typography, Button, Dialog, DialogHeader, DialogBody, DialogFooter, Textarea } from '@material-tailwind/react';

const AssessmentReviewDashboard = () => {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [action, setAction] = useState('');
  const [managerNotes, setManagerNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [filter, setFilter] = useState('pending'); // 'pending', 'approved', 'denied', 'all'

  const managerInfo = {
    name: `${sessionStorage.getItem('firstName') || ''} ${sessionStorage.getItem('lastName') || ''}`.trim(),
    id: sessionStorage.getItem('staffId') || 'MANAGER001'
  };

  useEffect(() => {
    fetchAssessments();
  }, [filter]);

  const fetchAssessments = async () => {
    try {
      setLoading(true);
      const statusFilter = filter === 'all' ? '' : filter;
      const response = await fetch(`http://localhost:3000/marefiya/api/socialWorker/getAssessmentsForReview?status=${statusFilter}`);
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setAssessments(data.data.assessments || []);
        } else {
          setMessage('Failed to fetch assessments');
        }
      } else {
        setMessage('Error fetching assessments');
      }
    } catch (error) {
      console.error('Error fetching assessments:', error);
      setMessage('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  const handleActionClick = (assessment, actionType) => {
    setSelectedAssessment(assessment);
    setAction(actionType);
    setManagerNotes('');
    setOpenDialog(true);
  };

  const handleConfirmAction = async () => {
    if (!selectedAssessment || !action) return;

    setSubmitting(true);
    try {
      const response = await fetch(`http://localhost:3000/marefiya/api/socialWorker/managerAction/${selectedAssessment._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: action === 'approve' ? 'manager_approve' : 'manager_deny',
          managerNotes: managerNotes,
          reviewedBy: managerInfo.id
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setMessage(`Assessment ${action}d successfully!`);
          setOpenDialog(false);
          fetchAssessments(); // Refresh the list
        } else {
          setMessage('Failed to process assessment action');
        }
      } else {
        setMessage('Error processing assessment action');
      }
    } catch (error) {
      console.error('Error processing assessment action:', error);
      setMessage('Error connecting to server');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'denied': return 'bg-red-100 text-red-800';
      case 'manager_approved': return 'bg-green-100 text-green-800';
      case 'manager_denied': return 'bg-red-200 text-red-900';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return 'Approved by Social Worker';
      case 'denied': return 'Denied by Social Worker';
      case 'manager_approved': return 'Approved by Manager';
      case 'manager_denied': return 'Denied by Manager';
      default: return 'Pending';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="container mx-auto p-6">
      <Card className="mb-6">
        <div className="p-6">
          <Typography variant="h3" className="mb-4">Assessment Review Dashboard</Typography>
          
          {/* Filter Buttons */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={filter === 'pending' ? 'filled' : 'outlined'}
              size="sm"
              onClick={() => setFilter('pending')}
              className="mr-2"
            >
              Pending Review ({assessments.filter(a => ['approved', 'denied'].includes(a.status)).length})
            </Button>
            <Button
              variant={filter === 'all' ? 'filled' : 'outlined'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All Assessments
            </Button>
          </div>

          {/* Message Display */}
          {message && (
            <div className={`mb-4 p-3 rounded-md ${
              message.includes('successfully') 
                ? 'bg-green-100 text-green-800 border border-green-300' 
                : 'bg-red-100 text-red-800 border border-red-300'
            }`}>
              <Typography variant="small">{message}</Typography>
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="text-center py-8">
              <Typography>Loading assessments...</Typography>
            </div>
          ) : (
            /* Assessments Table */
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left">Date</th>
                    <th className="px-4 py-2 text-left">Social Worker</th>
                    <th className="px-4 py-2 text-left">Adoptive Parent</th>
                    <th className="px-4 py-2 text-left">Action</th>
                    <th className="px-4 py-2 text-left">Status</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {assessments.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-8 text-gray-500">
                        No assessments found for the selected filter.
                      </td>
                    </tr>
                  ) : (
                    assessments.map((assessment) => (
                      <tr key={assessment._id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-2">
                          <Typography variant="small">
                            {formatDate(assessment.submittedAt)}
                          </Typography>
                        </td>
                        <td className="px-4 py-2">
                          <Typography variant="small">
                            {assessment.staffName || 'N/A'}
                          </Typography>
                        </td>
                        <td className="px-4 py-2">
                          <Typography variant="small">
                            {assessment.caseInfo?.fatherName && assessment.caseInfo?.motherName
                              ? `${assessment.caseInfo.fatherName} & ${assessment.caseInfo.motherName}`
                              : assessment.caseInfo?.fatherName || 'N/A'
                            }
                          </Typography>
                        </td>
                        <td className="px-4 py-2">
                          <Typography variant="small" className="capitalize">
                            {assessment.action || 'N/A'}
                          </Typography>
                        </td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(assessment.status)}`}>
                            {getStatusText(assessment.status)}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex gap-2">
                            {['approved', 'denied'].includes(assessment.status) && (
                              <>
                                <Button
                                  size="sm"
                                  color="green"
                                  onClick={() => handleActionClick(assessment, 'approve')}
                                  disabled={submitting}
                                >
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  color="red"
                                  onClick={() => handleActionClick(assessment, 'deny')}
                                  disabled={submitting}
                                >
                                  Deny
                                </Button>
                              </>
                            )}
                            <Button
                              size="sm"
                              color="blue"
                              onClick={() => {
                                setSelectedAssessment(assessment);
                                setAction('view');
                                setOpenDialog(true);
                              }}
                            >
                              View Details
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>

      {/* Action Confirmation Dialog */}
      <Dialog open={openDialog} handler={() => setOpenDialog(false)}>
        <DialogHeader>
          {action === 'view' ? 'Assessment Details' : `Confirm ${action} Assessment`}
        </DialogHeader>
        <DialogBody divider>
          {selectedAssessment && (
            <div>
              {action === 'view' ? (
                <div className="space-y-4">
                  <div>
                    <Typography variant="h6" className="mb-2">Assessment Information</Typography>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Typography variant="small" className="font-medium">Social Worker:</Typography>
                        <Typography variant="small">{selectedAssessment.staffName}</Typography>
                      </div>
                      <div>
                        <Typography variant="small" className="font-medium">Submitted:</Typography>
                        <Typography variant="small">{formatDate(selectedAssessment.submittedAt)}</Typography>
                      </div>
                      <div>
                        <Typography variant="small" className="font-medium">Adoptive Parent:</Typography>
                        <Typography variant="small">
                          {selectedAssessment.caseInfo?.fatherName && selectedAssessment.caseInfo?.motherName
                            ? `${selectedAssessment.caseInfo.fatherName} & ${selectedAssessment.caseInfo.motherName}`
                            : selectedAssessment.caseInfo?.fatherName || 'N/A'
                          }
                        </Typography>
                      </div>
                      <div>
                        <Typography variant="small" className="font-medium">Contact:</Typography>
                        <Typography variant="small">{selectedAssessment.caseInfo?.email || 'N/A'}</Typography>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Typography variant="h6" className="mb-2">Social Worker Action</Typography>
                    <Typography variant="small" className="capitalize">
                      {selectedAssessment.action} - {getStatusText(selectedAssessment.status)}
                    </Typography>
                  </div>

                  {selectedAssessment.assessmentData && Object.keys(selectedAssessment.assessmentData).length > 0 && (
                    <div>
                      <Typography variant="h6" className="mb-2">Assessment Data</Typography>
                      <div className="bg-gray-50 p-3 rounded max-h-40 overflow-y-auto">
                        <pre className="text-xs">
                          {JSON.stringify(selectedAssessment.assessmentData, null, 2)}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <Typography variant="small" className="mb-4">
                    Are you sure you want to <strong>{action}</strong> this assessment submitted by{' '}
                    <strong>{selectedAssessment.staffName}</strong> for{' '}
                    <strong>
                      {selectedAssessment.caseInfo?.fatherName && selectedAssessment.caseInfo?.motherName
                        ? `${selectedAssessment.caseInfo.fatherName} & ${selectedAssessment.caseInfo.motherName}`
                        : selectedAssessment.caseInfo?.fatherName || 'N/A'
                      }
                    </strong>?
                  </Typography>
                  
                  <div className="mb-4">
                    <Typography variant="small" className="font-medium mb-2">
                      Manager Notes (Optional):
                    </Typography>
                    <Textarea
                      value={managerNotes}
                      onChange={(e) => setManagerNotes(e.target.value)}
                      placeholder="Add any notes or comments about this decision..."
                      rows={4}
                      className="w-full"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogBody>
        <DialogFooter>
          <Button
            variant="text"
            color="gray"
            onClick={() => setOpenDialog(false)}
            disabled={submitting}
          >
            {action === 'view' ? 'Close' : 'Cancel'}
          </Button>
          {action !== 'view' && (
            <Button
              color={action === 'approve' ? 'green' : 'red'}
              onClick={handleConfirmAction}
              disabled={submitting}
            >
              {submitting ? 'Processing...' : `Confirm ${action}`}
            </Button>
          )}
        </DialogFooter>
      </Dialog>
    </div>
  );
};

export default AssessmentReviewDashboard;
