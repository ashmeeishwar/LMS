import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createTestUser() {
  try {
    console.log('Creating test user account...');

    // Check if test user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: 'suhuaiceng@gmail.com' },
    });

    if (existingUser) {
      console.log('Test user already exists:', existingUser);
      return;
    }

    // Create test user with hashed password
    const passwordHash = await bcrypt.hash(
      'YOUWILLNEVERGUESSTHEPASSWORD123',
      12
    );

    const testUser = await prisma.user.create({
      data: {
        email: 'suhuaiceng@gmail.com',
        nickname: 'SUHU AICENG',
        password_hash: passwordHash,
        provider: 'local',
      },
    });

    console.log('Test user created successfully:');
    console.log('- Name: SUHU AICENG');
    console.log('- Email: suhuaiceng@gmail.com');
    console.log('- Password: YOUWILLNEVERGUESSTHEPASSWORD123');
    console.log('- Provider: local (backup login method)');
  } catch (error) {
    console.error('Error creating test user:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createTestUser();
