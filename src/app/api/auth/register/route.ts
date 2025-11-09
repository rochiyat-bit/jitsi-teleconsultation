import { NextRequest, NextResponse } from 'next/server';
import { registerSchema } from '@/lib/validations/auth';
import { User, PatientProfile, DoctorProfile } from '@/lib/db/models';
import { ZodError } from 'zod';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate request body
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await User.findOne({
      where: { email: validatedData.email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Create user
    const user = await User.create({
      email: validatedData.email.toLowerCase(),
      password: validatedData.password,
      fullName: validatedData.fullName,
      phoneNumber: validatedData.phoneNumber,
      role: validatedData.role,
      isActive: true,
      emailVerified: false,
    });

    // Create profile based on role
    if (validatedData.role === 'patient') {
      await PatientProfile.create({
        userId: user.id,
        dateOfBirth: new Date(), // Placeholder, will be updated later
        gender: 'other', // Placeholder, will be updated later
      });
    } else if (validatedData.role === 'doctor') {
      await DoctorProfile.create({
        userId: user.id,
        specialization: '', // Will be updated later
        licenseNumber: '', // Will be updated later
        yearsOfExperience: 0,
        education: '', // Will be updated later
        consultationFee: 0, // Will be updated later
        availableHours: {},
        rating: 0,
        totalConsultations: 0,
        isVerified: false,
      });
    }

    // Return user data without password
    return NextResponse.json(
      {
        success: true,
        message: 'User registered successfully',
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
