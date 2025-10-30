import { DataSource } from 'typeorm';
import { Users } from '../entities/Users';
import { Roles } from '../entities/Roles';

export const seedUserAdmin = async (dataSource: DataSource) => {
    const userRepository = dataSource.getRepository(Users);
    const roleRepository = dataSource.getRepository(Roles);
    const adminRole = await roleRepository.findOneBy({ code: 'super_admin' });
    if (!adminRole) {
        console.log('Admin role not found. Please seed roles first.');
        return;
    }
    const role_id = adminRole.id;
    const adminUser = {
        email: 'admin@gmail.com',
        password: 'Admin@123',
        name: 'Admin User',
        slug: 'admin-user',
        role_id: role_id,
    };
    const existingUser = await userRepository.findOneBy({ email: adminUser.email });

    if (existingUser) {
        console.log('Admin user already exists. Skipping creation.');
        return;
    }
    const user = userRepository.create(adminUser);
    await userRepository.save(user);
    console.log('✅ Created admin user:', adminUser.email);
}