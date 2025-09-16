const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Create booking
router.post('/', async (req, res) => {
  const { userId, providerId, serviceId, scheduledDate, scheduledTime, address, notes, totalAmount } = req.body;

  try {
    const db = admin.firestore();
    const bookingRef = await db.collection('bookings').add({
      userId,
      providerId,
      serviceId,
      scheduledDate,
      scheduledTime,
      address,
      notes,
      totalAmount,
      status: 'pending', // pending, confirmed, in-progress, completed, cancelled
      paymentStatus: 'pending', // pending, paid, refunded
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, bookingId: bookingRef.id });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Get user bookings
router.get('/user/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const db = admin.firestore();
    const bookingsSnapshot = await db.collection('bookings')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();
    
    const bookings = [];
    bookingsSnapshot.forEach(doc => {
      bookings.push({ id: doc.id, ...doc.data() });
    });

    res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Get provider bookings
router.get('/provider/:providerId', async (req, res) => {
  const { providerId } = req.params;

  try {
    const db = admin.firestore();
    const bookingsSnapshot = await db.collection('bookings')
      .where('providerId', '==', providerId)
      .orderBy('createdAt', 'desc')
      .get();
    
    const bookings = [];
    bookingsSnapshot.forEach(doc => {
      bookings.push({ id: doc.id, ...doc.data() });
    });

    res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error('Get provider bookings error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update booking status
router.put('/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const db = admin.firestore();
    await db.collection('bookings').doc(id).update({
      status,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, message: 'Booking status updated successfully' });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;