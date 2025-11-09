import { initializeDatabase, User, DoctorProfile, PatientProfile } from './models';
import bcrypt from 'bcryptjs';

async function seed() {
  try {
    console.log('🌱 Starting database seeding...');

    // Initialize database connection
    await initializeDatabase();

    // Create admin user
    console.log('Creating admin user...');
    const adminPassword = await bcrypt.hash('Admin@123', 12);
    const admin = await User.create({
      email: 'admin@teleconsult.com',
      password: adminPassword,
      fullName: 'System Administrator',
      phoneNumber: '+1234567890',
      role: 'admin',
      isActive: true,
      emailVerified: true,
    });
    console.log('✅ Admin user created:', admin.email);

    // Create sample doctors
    console.log('Creating sample doctors...');
    const doctorPassword = await bcrypt.hash('Doctor@123', 12);

    const doctor1 = await User.create({
      email: 'dr.smith@teleconsult.com',
      password: doctorPassword,
      fullName: 'Dr. John Smith',
      phoneNumber: '+1234567891',
      role: 'doctor',
      isActive: true,
      emailVerified: true,
    });

    await DoctorProfile.create({
      userId: doctor1.id,
      specialization: 'General Practitioner',
      licenseNumber: 'MD12345',
      yearsOfExperience: 15,
      education: 'MD from Harvard Medical School',
      consultationFee: 50.00,
      bio: 'Experienced general practitioner with over 15 years of medical practice.',
      rating: 4.8,
      totalConsultations: 500,
      isVerified: true,
      availableHours: {
        monday: [{ start: '09:00', end: '17:00' }],
        tuesday: [{ start: '09:00', end: '17:00' }],
        wednesday: [{ start: '09:00', end: '17:00' }],
        thursday: [{ start: '09:00', end: '17:00' }],
        friday: [{ start: '09:00', end: '15:00' }],
      },
    });
    console.log('✅ Doctor created:', doctor1.email);

    const doctor2 = await User.create({
      email: 'dr.johnson@teleconsult.com',
      password: doctorPassword,
      fullName: 'Dr. Sarah Johnson',
      phoneNumber: '+1234567892',
      role: 'doctor',
      isActive: true,
      emailVerified: true,
    });

    await DoctorProfile.create({
      userId: doctor2.id,
      specialization: 'Cardiologist',
      licenseNumber: 'MD23456',
      yearsOfExperience: 12,
      education: 'MD from Johns Hopkins University, Cardiology Fellowship',
      consultationFee: 75.00,
      bio: 'Board-certified cardiologist specializing in heart health and preventive care.',
      rating: 4.9,
      totalConsultations: 350,
      isVerified: true,
      availableHours: {
        monday: [{ start: '10:00', end: '18:00' }],
        tuesday: [{ start: '10:00', end: '18:00' }],
        thursday: [{ start: '10:00', end: '18:00' }],
        friday: [{ start: '10:00', end: '16:00' }],
      },
    });
    console.log('✅ Doctor created:', doctor2.email);

    const doctor3 = await User.create({
      email: 'dr.williams@teleconsult.com',
      password: doctorPassword,
      fullName: 'Dr. Michael Williams',
      phoneNumber: '+1234567893',
      role: 'doctor',
      isActive: true,
      emailVerified: true,
    });

    await DoctorProfile.create({
      userId: doctor3.id,
      specialization: 'Pediatrician',
      licenseNumber: 'MD34567',
      yearsOfExperience: 10,
      education: 'MD from Stanford University, Pediatrics Residency',
      consultationFee: 60.00,
      bio: 'Dedicated pediatrician passionate about child health and development.',
      rating: 4.7,
      totalConsultations: 400,
      isVerified: true,
      availableHours: {
        monday: [{ start: '08:00', end: '16:00' }],
        tuesday: [{ start: '08:00', end: '16:00' }],
        wednesday: [{ start: '08:00', end: '16:00' }],
        thursday: [{ start: '08:00', end: '16:00' }],
        friday: [{ start: '08:00', end: '14:00' }],
      },
    });
    console.log('✅ Doctor created:', doctor3.email);

    // Create sample patients
    console.log('Creating sample patients...');
    const patientPassword = await bcrypt.hash('Patient@123', 12);

    const patient1 = await User.create({
      email: 'patient1@example.com',
      password: patientPassword,
      fullName: 'Alice Brown',
      phoneNumber: '+1234567894',
      role: 'patient',
      isActive: true,
      emailVerified: true,
    });

    await PatientProfile.create({
      userId: patient1.id,
      dateOfBirth: new Date('1990-05-15'),
      gender: 'female',
      bloodType: 'A+',
      allergies: 'Penicillin',
      medicalHistory: 'No significant medical history',
      emergencyContactName: 'Bob Brown',
      emergencyContactPhone: '+1234567895',
    });
    console.log('✅ Patient created:', patient1.email);

    const patient2 = await User.create({
      email: 'patient2@example.com',
      password: patientPassword,
      fullName: 'David Chen',
      phoneNumber: '+1234567896',
      role: 'patient',
      isActive: true,
      emailVerified: true,
    });

    await PatientProfile.create({
      userId: patient2.id,
      dateOfBirth: new Date('1985-08-22'),
      gender: 'male',
      bloodType: 'O+',
      allergies: 'None',
      medicalHistory: 'Hypertension (controlled with medication)',
      emergencyContactName: 'Emily Chen',
      emergencyContactPhone: '+1234567897',
    });
    console.log('✅ Patient created:', patient2.email);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📝 Sample Credentials:');
    console.log('━'.repeat(50));
    console.log('\nAdmin:');
    console.log('  Email: admin@teleconsult.com');
    console.log('  Password: Admin@123');
    console.log('\nDoctors:');
    console.log('  Email: dr.smith@teleconsult.com');
    console.log('  Password: Doctor@123');
    console.log('  (Also: dr.johnson@teleconsult.com, dr.williams@teleconsult.com)');
    console.log('\nPatients:');
    console.log('  Email: patient1@example.com');
    console.log('  Password: Patient@123');
    console.log('  (Also: patient2@example.com)');
    console.log('━'.repeat(50));

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seed if this file is executed directly
if (require.main === module) {
  seed();
}

export default seed;
