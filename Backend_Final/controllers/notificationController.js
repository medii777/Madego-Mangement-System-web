import Notification from '../models/notificationModel.js';
import Staff from '../models/staffModel.js';

// Create a new notification
const createNotification = async (req, res) => {
  try {
    const { recipientId, recipientRole, senderId, type, title, message, relatedData, priority } = req.body;

    // Validate required fields
    if (!recipientId || !recipientRole || !senderId || !type || !title || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields: recipientId, recipientRole, senderId, type, title, message'
      });
    }

    // Create new notification
    const newNotification = new Notification({
      recipientId,
      recipientRole,
      senderId,
      type,
      title,
      message,
      relatedData: relatedData || {},
      priority: priority || 'medium'
    });

    // Save to database
    const savedNotification = await newNotification.save();

    res.status(201).json({
      status: 'success',
      message: 'Notification created successfully',
      data: {
        notification: savedNotification
      }
    });

  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to create notification',
      error: error.message
    });
  }
};

// Get notifications by recipient
const getNotificationsByRecipient = async (req, res) => {
  try {
    const { recipientId } = req.params;

    if (!recipientId) {
      return res.status(400).json({
        status: 'error',
        message: 'recipientId is required'
      });
    }

    const notifications = await Notification.find({ recipientId })
      .populate('senderId', 'firstName lastName email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: {
        notifications: notifications
      }
    });

  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch notifications',
      error: error.message
    });
  }
};

// Get notifications by role
const getNotificationsByRole = async (req, res) => {
  try {
    const { role } = req.params;

    if (!role) {
      return res.status(400).json({
        status: 'error',
        message: 'role is required'
      });
    }

    const notifications = await Notification.find({ recipientRole: role })
      .populate('senderId', 'firstName lastName email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: {
        notifications: notifications
      }
    });

  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch notifications',
      error: error.message
    });
  }
};

// Mark notification as read
const markNotificationAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedNotification = await Notification.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );

    if (!updatedNotification) {
      return res.status(404).json({
        status: 'error',
        message: 'Notification not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Notification marked as read',
      data: {
        notification: updatedNotification
      }
    });

  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to mark notification as read',
      error: error.message
    });
  }
};

// Delete notification
const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedNotification = await Notification.findByIdAndDelete(id);

    if (!deletedNotification) {
      return res.status(404).json({
        status: 'error',
        message: 'Notification not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Notification deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete notification',
      error: error.message
    });
  }
};

export {
  createNotification,
  getNotificationsByRecipient,
  getNotificationsByRole,
  markNotificationAsRead,
  deleteNotification
};
