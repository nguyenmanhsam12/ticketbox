import { DataSource } from 'typeorm';
import { Categories } from '../entities/Categories';

export const seedCategory = async (dataSource: DataSource) => {
    const cateRepository = dataSource.getRepository(Categories);
    const categories = [
        { id: 1, slug: 'nhac-song', name: 'Nhạc sống' },
        { id: 2, slug: 'san-khau-va-nghe-thuat', name: 'Sân khấu & Nghệ thuật' },
        { id: 3, slug: 'the-thao', name: 'Thể thao' },
        { id: 4, slug: 'khac', name: 'Khác' },
    ];

    const existingCate = await cateRepository.find();
    const duplicateIds = categories.some((role) =>
        existingCate.some((cate) => cate.id === role.id),
    );

    if (duplicateIds) {
        console.log('Duplicate IDs found. Truncating table...');
        await dataSource.query('SET FOREIGN_KEY_CHECKS = 0;');
        await cateRepository.clear();
        await dataSource.query('SET FOREIGN_KEY_CHECKS = 1;');
    }


    for (const cate of categories) {
        await cateRepository.save(cate);
        console.log(`✅ Created cate: ${cate.name}`);
    }
};
