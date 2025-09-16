const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Signup endpoint
router.post('/signup', async (req, res) => {
  const { uid, name, email, type, address, services, idProofType, idProofFile, password } = req.body;

  try {
    console.log('Signup request received:', { name, email, type, uid });
    
    // Validate required fields
    if (!name || !email || !type) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and type are required fields' 
      });
    }

    if (!['user', 'provider'].includes(type)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid user type. Must be "user" or "provider"' 
      });
    }
    
    const db = admin.firestore();
    
    // If uid is not provided, create user in Firebase Auth first
    let userId = uid;
    if (!userId) {
      if (!password) {
        return res.status(400).json({ 
          success: false, 
          message: 'Password is required when uid is not provided' 
        });
      }
      
      const userRecord = await admin.auth().createUser({
        email,
        password,
        displayName: name
      });
      userId = userRecord.uid;
      console.log('Created Firebase Auth user:', userId);
    }
    
    // Save to appropriate Firestore collection based on type
    if (type === 'provider') {
      console.log('Saving to providers collection');
      await db.collection('providers').doc(userId).set({
        uid: userId,
        name,
        email,
        address: address || '',
        services: services || [],
        idProofType: idProofType || '',
        idProofFile: idProofFile || '',
        status: 'pending',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log('Provider data saved successfully');
    } else {
      console.log('Saving to users collection');
      await db.collection('users').doc(userId).set({
        uid: userId,
        name,
        email,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log('User data saved successfully');
    }

    res.status(200).json({ 
      success: true, 
      uid: userId, 
      message: `${type.charAt(0).toUpperCase() + type.slice(1)} account created successfully` 
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Internal server error during signup' 
    });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  const { uid, email, type, password } = req.body;

  try {
    const db = admin.firestore();
    let userData = null;
    let userId = uid;

    // If uid not provided, authenticate with email/password
    if (!userId && email && password) {
      try {
        const userRecord = await admin.auth().getUserByEmail(email);
        userId = userRecord.uid;
      } catch (authError) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
    }

    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID or email/password required' });
    }

    if (type === 'admin') {
      const adminDoc = await db.collection('admins').doc(userId).get();
      if (adminDoc.exists) {
        userData = adminDoc.data();
      } else {
        return res.status(403).json({ success: false, message: 'Access denied. Admin privileges required.' });
      }
    } else if (type === 'provider') {
      const providerDoc = await db.collection('providers').doc(userId).get();
      if (providerDoc.exists) {
        userData = providerDoc.data();
      }
    } else {
      const userDoc = await db.collection('users').doc(userId).get();
      if (userDoc.exists) {
        userData = userDoc.data();
      }
    }

    if (userData) {
      res.status(200).json({ success: true, user: userData });
    } else {
      res.status(404).json({ success: false, message: 'User data not found' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Create admin endpoint (for initial admin setup)
router.post('/create-admin', async (req, res) => {
  const { uid, name, email } = req.body;

  try {
    const db = admin.firestore();
    await db.collection('admins').doc(uid).set({
      uid,
      name,
      email,
      role: 'admin',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.status(200).json({ success: true, message: 'Admin created successfully' });
  } catch (error) {
    console.error('Create admin error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
