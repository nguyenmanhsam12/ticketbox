import { DataSource } from 'typeorm';
import { seedRoles } from './seeds/roles.seed';
import { AppDataSource } from '../../data-source';
import { seedCategory } from './seeds/categories.seed';
import { seedUserAdmin } from './seeds/userAdmin.seed';

const runSeed = async () => {
  try {
    const dataSource: DataSource = await AppDataSource.initialize();

    console.log('🚀 Start seeding database...');
    await seedRoles(dataSource);
    await seedCategory(dataSource);
    await seedUserAdmin(dataSource);

    console.log('🎉 Seeding completed!');
    await dataSource.destroy();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  }
};

runSeed();
