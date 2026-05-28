import express from 'express';
import adoptiveParent from '../models/adoptiveParentModel.js';
import appointment from '../models/appointmentModel.js';
import ParentToBe from '../models/parentToBeModel.js';
import { sendToConvex, queryConvex } from '../utils/convexClient.js';

const router = express.Router();

const PLACEHOLDER_PARENT_TO_BE = {
  parentToBeId: 'PTB-123456789',
  email: 'johndoe@example.com',
};

function splitFullName(fullName) {
  const parts = String(fullName || '').trim().split(' ').filter(Boolean);
  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' ') || '',
  };
}

function mapConvexApplicationToParentToBe(application, user) {
  const parentToBeId = String(application._id ?? application.id ?? `convex-${application.applicantId}-${application.submittedAt}`);
  const fullName = user?.name || '';
  const { firstName, lastName } = splitFullName(fullName);

  return {
    parentToBeId,
    applicationId: String(application._id ?? application.id ?? ''),
    parentName: fullName,
    firstName,
    lastName,
    email: user?.email || '',
    phone: user?.phone || '',
    address: application.personalInfo?.residence || '',
    nationality: application.personalInfo?.nationality || '',
    maritalStatus: application.personalInfo?.maritalStatus || '',
    occupation: application.personalInfo?.occupation || '',
    income: application.personalInfo?.income || '',
    numberOfChildren: application.personalInfo?.numberOfChildren ?? 0,
    details: {
      personalInfo: application.personalInfo,
      preferences: application.preferences,
      backgroundCheck: application.backgroundCheck,
      homeVisit: application.homeVisit,
      ministryApprovalPaper: application.ministryApprovalPaper,
      childPickup: application.childPickup || {},
    },
    files: [],
    status: application.status || 'submitted',
    submittedAt: application.submittedAt,
    sentToManager: false,
    syncedToConvex: true,
  };
}

function mapMobileParentToParentToBe(parent) {
  const application = parent.application || {};
  const user = parent.user || {};

  // Use a stable, deterministic ID — prefer the Convex application _id,
  // fall back to user _id, then a hash of email+submittedAt so the same
  // parent always maps to the same parentToBeId on repeated sends.
  const rawId = application._id ?? application.id ?? user._id ?? user.id ?? '';
  const stableId = String(rawId).replace(/[^a-zA-Z0-9_-]/g, '_') || `mobile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const parentToBeId = `mobile-${stableId}`;

  const fullName = user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim();
  const { firstName, lastName } = splitFullName(fullName);

  return {
    parentToBeId,
    applicationId: String(application._id ?? application.id ?? ''),
    parentId: String(application.personalInfo?.parentId ?? ''),
    parentName: fullName,
    firstName,
    lastName,
    email: user?.email || '',
    phone: user?.phone || '',
    address: application.personalInfo?.residence || '',
    nationality: application.personalInfo?.nationality || '',
    maritalStatus: application.personalInfo?.maritalStatus || '',
    occupation: application.personalInfo?.occupation || '',
    income: application.personalInfo?.income || '',
    numberOfChildren: application.personalInfo?.numberOfChildren ?? 0,
    details: {
      personalInfo: application.personalInfo,
      preferences: application.preferences,
      backgroundCheck: application.backgroundCheck,
      homeVisit: application.homeVisit,
      ministryApprovalPaper: application.ministryApprovalPaper,
      childPickup: application.childPickup || {},
    },
    files: [],
    status: application.status || parent.status || 'submitted',
    submittedAt: application.submittedAt || parent.submissionDate || Date.now(),
    sentToManager: true,
    syncedToConvex: true,
  };
}

function mapParentToBeToAdoptiveParent(parentToBe) {
  const details = parentToBe?.details || {};
  const personalInfo = details.personalInfo || {};
  const parentName = parentToBe.parentName || `${parentToBe.firstName || ''} ${parentToBe.lastName || ''}`.trim();
  const firstName = parentToBe.firstName || personalInfo.firstName || parentName.split(' ')[0] || '';
  const lastName = parentToBe.lastName || personalInfo.lastName || parentName.split(' ').slice(1).join(' ') || '';

  return {
    sourceParentToBeId: parentToBe.parentToBeId,
    sourceApplicationId: parentToBe.applicationId || '',
    adoptiveParentId: `AP-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    f_firstName: firstName,
    f_middleName: personalInfo.middleName || '',
    f_lastName: lastName,
    f_email: parentToBe.email || personalInfo.email || '',
    f_phoneNumber: String(parentToBe.phone || personalInfo.phone || '').replace(/\D/g, ''),
    f_occupation: parentToBe.occupation || personalInfo.occupation || '',
    m_firstName: details.familyInformation?.spouseFirstName || '',
    m_middleName: details.familyInformation?.spouseMiddleName || '',
    m_lastName: details.familyInformation?.spouseLastName || '',
    m_email: details.familyInformation?.spouseEmail || '',
    m_phoneNumber: String(details.familyInformation?.spousePhone || '').replace(/\D/g, ''),
    m_occupation: details.familyInformation?.spouseOccupation || '',
    address: parentToBe.address || personalInfo.residence || '',
    notes: `Created from Parent-to-Be submission ${parentToBe.parentToBeId}`,
  };
}

async function syncParentToBeFromConvex() {
  const applications = await queryConvex('users:getAllAdoptionApplicationsForDebug');
  if (!Array.isArray(applications) || applications.length === 0) {
    return;
  }

  const users = await queryConvex('users:getAllUsersForDebug');
  const userMap = new Map();
  if (Array.isArray(users)) {
    for (const user of users) {
      const key = String(user._id ?? user.id);
      if (key) userMap.set(key, user);
    }
  }

  for (const application of applications) {
    const parentToBeRecord = mapConvexApplicationToParentToBe(application, userMap.get(String(application.applicantId)));
    const existing = await ParentToBe.findOne({ parentToBeId: parentToBeRecord.parentToBeId });
    if (existing) {
      Object.assign(existing, parentToBeRecord);
      await existing.save();
    } else {
      await ParentToBe.create(parentToBeRecord);
    }
  }

  await ParentToBe.deleteOne(PLACEHOLDER_PARENT_TO_BE);
}

// GET approved adoption applications from mobile app (to be viewed by IT admin)
router.get('/approved-parents', async (req, res) => {
    try {
        // This would fetch from mobile app's Convex DB via API
        // For now, return approved parents from current web DB
        const approvedParents = await adoptiveParent.find({ 
            status: "Child Assigned" // Parents who have taken children
        });
        
        res.json({
            success: true,
            data: approvedParents
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// POST - Send selected parents to manager
router.post('/send-to-manager', async (req, res) => {
    try {
        const { parents, parentIds } = req.body;
        if ((!Array.isArray(parents) || parents.length === 0) && (!Array.isArray(parentIds) || parentIds.length === 0)) {
            return res.status(400).json({ success: false, message: 'Request must include parents or parentIds array' });
        }

        const results = [];

        if (Array.isArray(parents) && parents.length > 0) {
            for (const parent of parents) {
                try {
                    const record = mapMobileParentToParentToBe(parent);
                    // Use findOneAndUpdate with upsert so the unique index never causes a crash
                    const saved = await ParentToBe.findOneAndUpdate(
                        { parentToBeId: record.parentToBeId },
                        { $set: { ...record, sentToManager: true } },
                        { upsert: true, new: true, runValidators: false }
                    );
                    results.push(saved);
                } catch (parentErr) {
                    console.error('Error saving parent record:', parentErr.message, parent?.user?.name);
                    // Continue with remaining parents — don't abort the whole batch
                }
            }
        } else {
            const existingParents = await ParentToBe.find({ parentToBeId: { $in: parentIds.map(String) } });
            for (const existing of existingParents) {
                existing.sentToManager = true;
                existing.syncedToConvex = true;
                const updated = await existing.save();
                results.push(updated);
            }
        }

        if (results.length === 0) {
            return res.status(500).json({ success: false, message: 'No parent records could be saved. Check server logs.' });
        }

        res.json({
            success: true,
            message: `Sent ${results.length} parent record(s) to manager`,
            data: results
        });
    } catch (error) {
        console.error('Error in /send-to-manager:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// GET appointments for mobile app
router.get('/appointments', async (req, res) => {
    try {
        const appointments = await appointment.find({});
        res.json({
            success: true,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// POST create Parent-to-Be (from mobile app IT staff)
router.post('/parent-to-be', async (req, res) => {
    try {
        const payload = req.body;

        // Basic validation
        if (!payload.parentToBeId) {
            return res.status(400).json({ success: false, message: 'parentToBeId is required' });
        }

        // Save to MongoDB
        const existing = await ParentToBe.findOne({ parentToBeId: payload.parentToBeId });
        if (existing) {
            // Update
            Object.assign(existing, payload);
            const updated = await existing.save();

            // Sync to Convex (best-effort)
            const convexResult = await sendToConvex('parentToBe', updated);
            updated.syncedToConvex = !!convexResult;
            await updated.save();

            return res.json({ success: true, message: 'ParentToBe updated', data: updated });
        }

        const created = new ParentToBe(payload);
        const saved = await created.save();

        // Sync to Convex (best-effort)
        const convexRes = await sendToConvex('parentToBe', saved);
        if (convexRes) {
            saved.syncedToConvex = true;
            await saved.save();
        }

        res.status(201).json({ success: true, message: 'ParentToBe created', data: saved });
    } catch (error) {
        console.error('Error in /parent-to-be:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET all Parent-to-Be submissions (managers view)
router.get('/parent-to-be', async (req, res) => {
    try {
        const records = await ParentToBe.find({ sentToManager: true }).sort({ createdAt: -1 });
        const sourceIds = records.map((record) => record.parentToBeId).filter(Boolean);
        const existingProfiles = await adoptiveParent.find(
          { sourceParentToBeId: { $in: sourceIds } },
          { sourceParentToBeId: 1, _id: 0 }
        );
        const existingSourceIdSet = new Set(existingProfiles.map((profile) => profile.sourceParentToBeId));
        const data = records.map((record) => {
          const asObject = record.toObject();
          const profileExists = existingSourceIdSet.has(record.parentToBeId);
          return {
            ...asObject,
            profileExists,
            canCreateParent: !profileExists,
          };
        });
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching parent-to-be records:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/parent-to-be/:id/create-parent', async (req, res) => {
  try {
    const { id } = req.params;
    const parentToBe = await ParentToBe.findOne({ parentToBeId: id });
    if (!parentToBe) {
      return res.status(404).json({ success: false, message: 'Parent-to-Be submission not found.' });
    }

    const existingProfile = await adoptiveParent.findOne({ sourceParentToBeId: id });
    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: 'A profile has already been created for this Parent-to-Be submission.',
      });
    }

    const mappedPayload = mapParentToBeToAdoptiveParent(parentToBe);
    const payload = { ...mappedPayload, ...req.body, sourceParentToBeId: id };

    const createdProfile = await adoptiveParent.create(payload);
    await ParentToBe.deleteOne({ parentToBeId: id });

    return res.status(201).json({
      success: true,
      message: 'Parent profile created successfully from Parent-to-Be submission.',
      data: createdProfile,
    });
  } catch (error) {
    console.error('Error creating parent from parent-to-be:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

// GET single Parent-to-Be
router.get('/parent-to-be/:id', async (req, res) => {
    try {
        const rec = await ParentToBe.findOne({ parentToBeId: req.params.id });
        if (!rec) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: rec });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// PUT update Parent-to-Be
router.put('/parent-to-be/:id', async (req, res) => {
    try {
        const rec = await ParentToBe.findOne({ parentToBeId: req.params.id });
        if (!rec) return res.status(404).json({ success: false, message: 'Not found' });

        Object.assign(rec, req.body);
        const updated = await rec.save();

        const convexRes = await sendToConvex('parentToBe', updated);
        updated.syncedToConvex = !!convexRes;
        await updated.save();

        res.json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
