import express from 'express';
const router = express.Router();
import {
  createNotification,
  getNotificationsByRecipient,
  getNotificationsByRole,
  markNotificationAsRead,
  deleteNotification
} from '../controllers/notificationController.js';

// POST - Create new notification
router.post('/create_notification', createNotification);

// GET - Get notifications by recipient
router.get('/get_notifications/:recipientId', getNotificationsByRecipient);

// GET - Get notifications by role
router.get('/get_notifications_by_role/:role', getNotificationsByRole);

// PATCH - Mark notification as read
router.patch('/mark_read/:id', markNotificationAsRead);

// DELETE - Delete notification
router.delete('/delete_notification/:id', deleteNotification);

export default router;
