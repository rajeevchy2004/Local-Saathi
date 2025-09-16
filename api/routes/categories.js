const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Get all categories
router.get('/', async (req, res) => {
  try {
    const db = admin.firestore();
    const categoriesSnapshot = await db.collection('categories').get();
    const categories = [];
    
    categoriesSnapshot.forEach(doc => {
      categories.push({ id: doc.id, ...doc.data() });
    });

    res.status(200).json({ success: true, categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Create category (Admin only)
router.post('/', async (req, res) => {
  const { name, description, icon, isActive } = req.body;

  try {
    const db = admin.firestore();
    const categoryRef = await db.collection('categories').add({
      name,
      description,
      icon,
      isActive: isActive !== undefined ? isActive : true,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, categoryId: categoryRef.id });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update category (Admin only)
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, icon, isActive } = req.body;

  try {
    const db = admin.firestore();
    await db.collection('categories').doc(id).update({
      name,
      description,
      icon,
      isActive,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, message: 'Category updated successfully' });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete category (Admin only)
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const db = admin.firestore();
    await db.collection('categories').doc(id).delete();

    res.status(200).json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;