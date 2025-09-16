const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Get all services
router.get('/', async (req, res) => {
  try {
    const db = admin.firestore();
    const servicesSnapshot = await db.collection('services').get();
    const services = [];
    
    servicesSnapshot.forEach(doc => {
      services.push({ id: doc.id, ...doc.data() });
    });

    res.status(200).json({ success: true, services });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Get services by category
router.get('/category/:categoryId', async (req, res) => {
  const { categoryId } = req.params;

  try {
    const db = admin.firestore();
    const servicesSnapshot = await db.collection('services')
      .where('categoryId', '==', categoryId)
      .where('isActive', '==', true)
      .get();
    
    const services = [];
    servicesSnapshot.forEach(doc => {
      services.push({ id: doc.id, ...doc.data() });
    });

    res.status(200).json({ success: true, services });
  } catch (error) {
    console.error('Get services by category error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Create service (Admin only)
router.post('/', async (req, res) => {
  const { name, description, categoryId, basePrice, duration, isActive } = req.body;

  try {
    const db = admin.firestore();
    const serviceRef = await db.collection('services').add({
      name,
      description,
      categoryId,
      basePrice,
      duration,
      isActive: isActive !== undefined ? isActive : true,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, serviceId: serviceRef.id });
  } catch (error) {
    console.error('Create service error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update service (Admin only)
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, categoryId, basePrice, duration, isActive } = req.body;

  try {
    const db = admin.firestore();
    await db.collection('services').doc(id).update({
      name,
      description,
      categoryId,
      basePrice,
      duration,
      isActive,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, message: 'Service updated successfully' });
  } catch (error) {
    console.error('Update service error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete service (Admin only)
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const db = admin.firestore();
    await db.collection('services').doc(id).delete();

    res.status(200).json({ success: true, message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Get provider services
router.get('/provider/:providerId', async (req, res) => {
  const { providerId } = req.params;

  try {
    const db = admin.firestore();
    const servicesSnapshot = await db.collection('providerServices')
      .where('providerId', '==', providerId)
      .get();
    
    const services = [];
    servicesSnapshot.forEach(doc => {
      services.push({ id: doc.id, ...doc.data() });
    });

    res.status(200).json({ success: true, services });
  } catch (error) {
    console.error('Get provider services error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Add provider service
router.post('/provider', async (req, res) => {
  const { providerId, name, description, categoryId, price, duration } = req.body;

  try {
    const db = admin.firestore();
    const serviceRef = await db.collection('providerServices').add({
      providerId,
      name,
      description,
      categoryId,
      price,
      duration,
      isActive: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, serviceId: serviceRef.id });
  } catch (error) {
    console.error('Add provider service error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;