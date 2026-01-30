import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@gymix.com' },
    update: {},
    create: {
      email: 'admin@gymix.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });
  console.log('Created admin user:', admin.email);

  // Create manager user
  const managerPassword = await bcrypt.hash('manager123', 12);
  const manager = await prisma.user.upsert({
    where: { email: 'manager@gymix.com' },
    update: {},
    create: {
      email: 'manager@gymix.com',
      password: managerPassword,
      name: 'Manager User',
      role: 'MANAGER',
    },
  });
  console.log('Created manager user:', manager.email);

  // Create staff user
  const staffPassword = await bcrypt.hash('staff123', 12);
  const staff = await prisma.user.upsert({
    where: { email: 'staff@gymix.com' },
    update: {},
    create: {
      email: 'staff@gymix.com',
      password: staffPassword,
      name: 'Staff User',
      role: 'STAFF',
    },
  });
  console.log('Created staff user:', staff.email);

  // Create membership plans
  const plans = [
    {
      name: 'Basic Plan',
      description: 'Perfect for beginners starting their fitness journey',
      price: 50,
      duration: 30,
      features: [
        'Equipment access',
        '2 group classes/week',
        'Locker room access',
        'Metric tracking basics',
      ],
      sortOrder: 1,
    },
    {
      name: 'Peak Essentials',
      description: 'Elevate your fitness journey with essential features',
      price: 49,
      duration: 30,
      features: [
        'State-of-the-art facilities',
        'Standard equipment',
        'Group classes',
        'Fitness assessments',
      ],
      sortOrder: 2,
    },
    {
      name: 'Peak Plus',
      description: 'Take your commitment up a notch',
      price: 69,
      duration: 30,
      features: [
        'All Essentials',
        'Priority class access',
        'Free PT session',
        'Locker room access',
        'Sauna Access',
      ],
      sortOrder: 3,
    },
    {
      name: 'Premium Plan',
      description: 'Full access to all facilities and premium features',
      price: 120,
      duration: 30,
      features: [
        'Unlimited equipment access',
        'All group classes',
        'Sauna & Recovery access',
        'Personal training (1/mo)',
        'Full Metric Hub access',
      ],
      sortOrder: 4,
    },
    {
      name: 'Peak Premium',
      description: 'The epitome of fitness luxury',
      price: 99,
      duration: 30,
      features: [
        'All Plus features',
        'Unlimited specialty programs',
        'Exclusive events',
        'Towel service',
        'Personal Nutrition Coach',
      ],
      sortOrder: 5,
    },
    {
      name: 'Annual Basic',
      description: 'Best value for basic membership',
      price: 450,
      duration: 365,
      features: [
        'All Basic Plan features',
        '2 months free',
        'Priority booking',
        'Free fitness assessment',
      ],
      sortOrder: 6,
    },
    {
      name: 'Annual Premium',
      description: 'Ultimate annual package with maximum savings',
      price: 1000,
      duration: 365,
      features: [
        'All Premium Plan features',
        '3 months free',
        'VIP locker',
        'Guest passes (2/mo)',
        'Quarterly PT sessions',
      ],
      sortOrder: 7,
    },
  ];

  for (const plan of plans) {
    const created = await prisma.membershipPlan.upsert({
      where: { id: plan.name.toLowerCase().replace(/\s+/g, '-') },
      update: plan,
      create: plan,
    });
    console.log('Created plan:', created.name);
  }

  // Create sample trainers
  const trainers = [
    {
      firstName: 'Brett',
      lastName: 'Rubio',
      email: 'brett.rubio@gymix.com',
      phone: '+1 555-0101',
      specializations: ['HIIT', 'Functional Training', 'Weight Loss'],
      certifications: ['NASM-CPT', 'CrossFit Level 2'],
      bio: 'Specialized in high-intensity training with 8+ years of experience helping clients achieve their fitness goals.',
      hourlyRate: 75,
      profileImage: 'https://framerusercontent.com/images/HYdXyKYGR3XGHw9x63LGHy0kXK4.jpg',
    },
    {
      firstName: 'Robin',
      lastName: 'Griffin',
      email: 'robin.griffin@gymix.com',
      phone: '+1 555-0102',
      specializations: ['Yoga', 'Pilates', 'Flexibility'],
      certifications: ['RYT-500', 'Pilates Certification'],
      bio: 'Co-Founder of Gymix with expertise in mindfulness and body-mind connection.',
      hourlyRate: 85,
      profileImage: 'https://framerusercontent.com/images/5FkXtt6kxG1UcbqqAeL7toj07Q.jpg',
    },
    {
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@gymix.com',
      phone: '+1 555-0103',
      specializations: ['Strength Training', 'Bodybuilding', 'Sports Performance'],
      certifications: ['NSCA-CSCS', 'USA Weightlifting'],
      bio: 'Founder of Gymix with 15+ years of experience in competitive bodybuilding and strength coaching.',
      hourlyRate: 100,
      profileImage: 'https://framerusercontent.com/images/WJCNX2vl9SLeuF3sGK18xytaQAs.jpg',
    },
    {
      firstName: 'Alex',
      lastName: 'Kent',
      email: 'alex.kent@gymix.com',
      phone: '+1 555-0104',
      specializations: ['Boxing', 'MMA', 'Self-Defense'],
      certifications: ['USA Boxing Coach', 'MMA Conditioning'],
      bio: 'Former amateur boxer turned fitness instructor, specializing in combat sports conditioning.',
      hourlyRate: 80,
      profileImage: 'https://framerusercontent.com/images/3neIXHJIfd1Y4mW43hGeWh6WPA.jpg',
    },
  ];

  for (const trainer of trainers) {
    const created = await prisma.trainer.upsert({
      where: { email: trainer.email },
      update: trainer,
      create: trainer,
    });
    console.log('Created trainer:', created.firstName, created.lastName);
  }

  // Create sample staff
  const staffMembers = [
    {
      employeeId: 'EMP-00001',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@gymix.com',
      phone: '+1 555-0201',
      position: 'Front Desk Manager',
      department: 'Operations',
      hireDate: new Date('2023-01-15'),
      salary: 45000,
    },
    {
      employeeId: 'EMP-00002',
      firstName: 'Michael',
      lastName: 'Chen',
      email: 'michael.chen@gymix.com',
      phone: '+1 555-0202',
      position: 'Facility Manager',
      department: 'Operations',
      hireDate: new Date('2022-06-01'),
      salary: 55000,
    },
    {
      employeeId: 'EMP-00003',
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@gymix.com',
      phone: '+1 555-0203',
      position: 'Membership Coordinator',
      department: 'Sales',
      hireDate: new Date('2023-08-20'),
      salary: 40000,
    },
  ];

  for (const staffMember of staffMembers) {
    const created = await prisma.staff.upsert({
      where: { email: staffMember.email },
      update: staffMember,
      create: staffMember,
    });
    console.log('Created staff:', created.firstName, created.lastName);
  }

  // Create sample members
  const members = [
    {
      memberNumber: 'GYM-202401-00001',
      firstName: 'James',
      lastName: 'Wilson',
      email: 'james.wilson@email.com',
      phone: '+1 555-1001',
      gender: 'MALE' as const,
      dateOfBirth: new Date('1990-05-15'),
      address: '123 Main St, New York, NY 10001',
      emergencyContact: 'Mary Wilson',
      emergencyPhone: '+1 555-1002',
    },
    {
      memberNumber: 'GYM-202401-00002',
      firstName: 'Emma',
      lastName: 'Thompson',
      email: 'emma.thompson@email.com',
      phone: '+1 555-1003',
      gender: 'FEMALE' as const,
      dateOfBirth: new Date('1988-09-22'),
      address: '456 Oak Ave, New York, NY 10002',
      emergencyContact: 'Tom Thompson',
      emergencyPhone: '+1 555-1004',
    },
    {
      memberNumber: 'GYM-202401-00003',
      firstName: 'David',
      lastName: 'Martinez',
      email: 'david.martinez@email.com',
      phone: '+1 555-1005',
      gender: 'MALE' as const,
      dateOfBirth: new Date('1995-03-10'),
      address: '789 Pine St, New York, NY 10003',
    },
    {
      memberNumber: 'GYM-202401-00004',
      firstName: 'Sophie',
      lastName: 'Anderson',
      email: 'sophie.anderson@email.com',
      phone: '+1 555-1006',
      gender: 'FEMALE' as const,
      dateOfBirth: new Date('1992-11-28'),
      address: '321 Elm Dr, New York, NY 10004',
    },
    {
      memberNumber: 'GYM-202401-00005',
      firstName: 'Chris',
      lastName: 'Brown',
      email: 'chris.brown@email.com',
      phone: '+1 555-1007',
      gender: 'MALE' as const,
      dateOfBirth: new Date('1985-07-04'),
    },
  ];

  const createdMembers = [];
  for (const member of members) {
    const created = await prisma.member.upsert({
      where: { email: member.email },
      update: member,
      create: member,
    });
    createdMembers.push(created);
    console.log('Created member:', created.firstName, created.lastName);
  }

  // Get plans for memberships
  const allPlans = await prisma.membershipPlan.findMany();
  const basicPlan = allPlans.find((p) => p.name === 'Basic Plan');
  const premiumPlan = allPlans.find((p) => p.name === 'Premium Plan');
  const peakPlusPlan = allPlans.find((p) => p.name === 'Peak Plus');

  // Create memberships for members
  if (basicPlan && premiumPlan && peakPlusPlan) {
    const now = new Date();

    // Member 1: Active Premium (expires in 20 days)
    const endDate1 = new Date(now);
    endDate1.setDate(endDate1.getDate() + 20);
    await prisma.membershipHistory.create({
      data: {
        memberId: createdMembers[0].id,
        planId: premiumPlan.id,
        startDate: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        endDate: endDate1,
        status: 'ACTIVE',
      },
    });

    // Member 2: Active Peak Plus (expires in 5 days - expiring soon!)
    const endDate2 = new Date(now);
    endDate2.setDate(endDate2.getDate() + 5);
    await prisma.membershipHistory.create({
      data: {
        memberId: createdMembers[1].id,
        planId: peakPlusPlan.id,
        startDate: new Date(now.getFullYear(), now.getMonth() - 1, 15),
        endDate: endDate2,
        status: 'ACTIVE',
      },
    });

    // Member 3: Active Basic (expires in 3 days - expiring soon!)
    const endDate3 = new Date(now);
    endDate3.setDate(endDate3.getDate() + 3);
    await prisma.membershipHistory.create({
      data: {
        memberId: createdMembers[2].id,
        planId: basicPlan.id,
        startDate: new Date(now.getFullYear(), now.getMonth() - 1, 20),
        endDate: endDate3,
        status: 'ACTIVE',
      },
    });

    // Member 4: Active Premium (expires in 45 days)
    const endDate4 = new Date(now);
    endDate4.setDate(endDate4.getDate() + 45);
    await prisma.membershipHistory.create({
      data: {
        memberId: createdMembers[3].id,
        planId: premiumPlan.id,
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        endDate: endDate4,
        status: 'ACTIVE',
      },
    });

    // Member 5: Expired membership
    const endDate5 = new Date(now);
    endDate5.setDate(endDate5.getDate() - 5);
    await prisma.membershipHistory.create({
      data: {
        memberId: createdMembers[4].id,
        planId: basicPlan.id,
        startDate: new Date(now.getFullYear(), now.getMonth() - 2, 1),
        endDate: endDate5,
        status: 'EXPIRED',
      },
    });

    // Update member 5 status to expired
    await prisma.member.update({
      where: { id: createdMembers[4].id },
      data: { status: 'EXPIRED' },
    });

    console.log('Created membership histories');
  }

  // Create sample payments
  for (let i = 0; i < 3; i++) {
    const payment = await prisma.payment.create({
      data: {
        memberId: createdMembers[i].id,
        amount: [50, 120, 69][i],
        paymentMethod: ['CARD', 'BANK_TRANSFER', 'CASH'][i] as any,
        description: `Membership payment - ${['Basic', 'Premium', 'Peak Plus'][i]} Plan`,
        status: 'COMPLETED',
        paymentDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      },
    });

    // Create invoice for payment
    await prisma.invoice.create({
      data: {
        invoiceNumber: `INV-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-0000${i + 1}`,
        paymentId: payment.id,
        totalAmount: payment.amount,
        status: 'PAID',
      },
    });
  }
  console.log('Created sample payments and invoices');

  console.log('Seed completed successfully!');
  console.log('\nLogin credentials:');
  console.log('Admin: admin@gymix.com / admin123');
  console.log('Manager: manager@gymix.com / manager123');
  console.log('Staff: staff@gymix.com / staff123');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
