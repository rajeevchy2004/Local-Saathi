const admin = require('firebase-admin');
require('dotenv').config();

// Initialize Firebase Admin
const serviceAccount = require('../serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: process.env.FIREBASE_DB_URL
});

const db = admin.firestore();

async function setupInitialData() {
  try {
    console.log('Setting up initial data...');

    // Categories
    const categories = [
      {
        name: 'Home Services',
        description: 'Essential home maintenance and repair services',
        icon: 'home_repair_service',
        isActive: true
      },
      {
        name: 'Personal Care',
        description: 'Beauty and wellness services',
        icon: 'spa',
        isActive: true
      },
      {
        name: 'Education',
        description: 'Learning and tutoring services',
        icon: 'school',
        isActive: true
      },
      {
        name: 'Health & Wellness',
        description: 'Fitness and health services',
        icon: 'fitness_center',
        isActive: true
      }
    ];

    console.log('Adding categories...');
    const categoryRefs = {};
    for (const category of categories) {
      const categoryRef = await db.collection('categories').add({
        ...category,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      categoryRefs[category.name] = categoryRef.id;
      console.log(`Added category: ${category.name}`);
    }

    // Services
    const services = [
      {
        name: 'Plumbing',
        description: 'Professional plumbing services for your home',
        categoryName: 'Home Services',
        basePrice: 500,
        duration: '2-3 hours',
        isActive: true
      },
      {
        name: 'Electrical Work',
        description: 'Safe and reliable electrical services',
        categoryName: 'Home Services',
        basePrice: 600,
        duration: '1-2 hours',
        isActive: true
      },
      {
        name: 'House Cleaning',
        description: 'Complete house cleaning services',
        categoryName: 'Home Services',
        basePrice: 800,
        duration: '3-4 hours',
        isActive: true
      },
      {
        name: 'Painting',
        description: 'Interior and exterior painting services',
        categoryName: 'Home Services',
        basePrice: 1200,
        duration: '1-2 days',
        isActive: true
      },
      {
        name: 'Carpentry',
        description: 'Custom carpentry and furniture repair',
        categoryName: 'Home Services',
        basePrice: 800,
        duration: '2-4 hours',
        isActive: true
      },
      {
        name: 'Beauty Services',
        description: 'Professional beauty and grooming services',
        categoryName: 'Personal Care',
        basePrice: 1000,
        duration: '1-2 hours',
        isActive: true
      },
      {
        name: 'Tutoring',
        description: 'Academic tutoring for all subjects',
        categoryName: 'Education',
        basePrice: 400,
        duration: '1 hour',
        isActive: true
      },
      {
        name: 'Fitness Training',
        description: 'Personal fitness training sessions',
        categoryName: 'Health & Wellness',
        basePrice: 600,
        duration: '1 hour',
        isActive: true
      }
    ];

    console.log('Adding services...');
    for (const service of services) {
      const { categoryName, ...serviceData } = service;
      await db.collection('services').add({
        ...serviceData,
        categoryId: categoryRefs[categoryName],
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log(`Added service: ${service.name}`);
    }

    console.log('Initial data setup completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('Error setting up initial data:', error);
    process.exit(1);
  }
}

setupInitialData();