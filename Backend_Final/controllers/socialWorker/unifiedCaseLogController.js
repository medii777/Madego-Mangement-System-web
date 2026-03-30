import asyncHandler from 'express-async-handler';
import childCaseLog from '../../models/childCaseLogModel.js';
import adoptiveParentCaseLog from '../../models/adoptiveParentCaseLogModel.js';

// Unified case log creation for both child and parent logs
export const createCaseLog = asyncHandler(async (req, res) => {
    try {
        const { caseId, staffId, adoptiveParentId, childId, action, description, status, date } = req.body;
        
        console.log('Received case log data:', { caseId, staffId, adoptiveParentId, childId, action, description, status, date });
        
        // Create child case log if childId is provided
        if (childId) {
            const newChildCaseLog = await childCaseLog.create({
                caseId,
                cCaseLogDoc: description || `Case ${action}`,
                cDate: date || new Date().toISOString().slice(0, 10),
                cStatus: status || 'completed'
            });
            
            console.log('Child case log created:', newChildCaseLog);
        }
        
        // Create parent case log if adoptiveParentId is provided
        if (adoptiveParentId) {
            const logDescription = description || `Case ${action || 'created'}`;
            console.log('Creating parent case log with:', { caseId, pCaseLogDoc: logDescription, pDate: date || new Date().toISOString().slice(0, 10), pStatus: status || 'completed' });
            
            const newParentCaseLog = await adoptiveParentCaseLog.create({
                caseId,
                pCaseLogDoc: logDescription,
                pDate: date || new Date().toISOString().slice(0, 10),
                pStatus: status || 'completed'
            });
            
            console.log('Parent case log created:', newParentCaseLog);
        }
        
        res.status(200).json({
            status: 'success',
            message: 'Case Log Created Successfully',
            data: {
                created: true
            },
        });
    } catch (error) {
        console.log('Error creating case log:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to create Case Log.',
            error: error.message,
        });
    }
});

export const getCaseLogs = asyncHandler(async (req, res) => {
    try {
        const { caseId, staffId } = req.query;
        
        let logs = [];
        
        // Get child case logs
        const childLogs = await childCaseLog.find()
            .select('childCaseLogId caseId cCaseLogDoc cDate cStatus');
        
        logs = logs.concat(childLogs.map(log => ({
            ...log.toObject(),
            type: 'child',
            caseLogId: log.childCaseLogId,
            caseId: log.caseId,
            description: log.cCaseLogDoc,
            date: log.cDate,
            status: log.cStatus
        })));
        
        // Get parent case logs
        const parentLogs = await adoptiveParentCaseLog.find()
            .select('parentCaseLogId caseId pCaseLogDoc pDate pStatus');
        
        logs = logs.concat(parentLogs.map(log => ({
            ...log.toObject(),
            type: 'parent',
            caseLogId: log.parentCaseLogId,
            caseId: log.caseId,
            description: log.pCaseLogDoc,
            date: log.pDate,
            status: log.pStatus
        })));
        
        // Sort by date (newest first)
        logs.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        res.status(200).json({
            status: 'success',
            message: 'Case Logs fetched Successfully',
            data: {
                caseLogs: logs
            },
        });
    } catch (error) {
        console.log('Error fetching case logs:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch Case Logs.',
            error: error.message,
        });
    }
});
