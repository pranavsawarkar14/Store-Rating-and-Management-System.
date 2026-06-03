import { User, Store, Rating } from '../models/index.js';

export const seedDatabase = async () => {
  try {
    // Check if database already has data
    const userCount = await User.count();
    if (userCount > 0) {
      console.log('Database already seeded. Skipping seed operation.');
      return;
    }

    console.log('Seeding database...');

    // Create admin user
    const admin = await User.create({
      name: 'Administrator Account User',
      email: 'admin@storerating.com',
      password: 'Admin@1234',
      role: 'admin',
      address: '100 Admin Street, Administrative City',
    });

    // Create normal users
    const user1 = await User.create({
      name: 'Regular Platform User One',
      email: 'user1@example.com',
      password: 'User1@Pass!',
      role: 'user',
      address: '101 User Lane, User City',
    });

    const user2 = await User.create({
      name: 'Regular Platform User Two',
      email: 'user2@example.com',
      password: 'User2@Pass!',
      role: 'user',
      address: '102 User Lane, User City',
    });

    const user3 = await User.create({
      name: 'Regular Platform User Three',
      email: 'user3@example.com',
      password: 'User3@Pass!',
      role: 'user',
      address: '103 User Lane, User City',
    });

    // Create store owners
    const owner1 = await User.create({
      name: 'StoreFront Owner Primary',
      email: 'owner1@example.com',
      password: 'Owner1@Pass!',
      role: 'store_owner',
      address: '201 Owner Avenue, Owner Town',
    });

    const owner2 = await User.create({
      name: 'StoreFront Owner Secondary',
      email: 'owner2@example.com',
      password: 'Owner2@Pass!',
      role: 'store_owner',
      address: '202 Owner Avenue, Owner Town',
    });

    // Create stores
    const store1 = await Store.create({
      name: 'The Grand Central Marketplace',
      email: 'grandcentral@store.com',
      address: '123 Main Street, Springfield',
      owner_id: owner1.id,
    });

    const store2 = await Store.create({
      name: 'Sunset Boulevard Retail Outlet',
      email: 'sunsetboulevard@store.com',
      address: '456 Sunset Blvd, Los Angeles',
      owner_id: owner2.id,
    });

    // Create sample ratings
    await Rating.create({
      user_id: user1.id,
      store_id: store1.id,
      rating: 5,
    });

    await Rating.create({
      user_id: user1.id,
      store_id: store2.id,
      rating: 4,
    });

    await Rating.create({
      user_id: user2.id,
      store_id: store1.id,
      rating: 3,
    });

    await Rating.create({
      user_id: user3.id,
      store_id: store2.id,
      rating: 5,
    });

    console.log('✅ Database seeded successfully!');
    console.log('\n📋 Sample Login Credentials:');
    console.log('Admin: admin@storerating.com / Admin@1234');
    console.log('User: user1@example.com / User1@Pass!');
    console.log('Store Owner: owner1@example.com / Owner1@Pass!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};
