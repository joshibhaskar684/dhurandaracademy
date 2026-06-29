import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { generateToken } from '@/lib/auth';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Check if role is admin
    if (user.role !== 'admin') {
      return NextResponse.json({ message: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Generate adminToken
    const adminToken = generateToken({ id: user.id, role: user.role });

    // Set session cookie (no maxAge)
    (await cookies()).set({
      name: 'adminToken',
      value: adminToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/'
    });

    return NextResponse.json(
      { 
        message: 'Admin login successful', 
        user: { id: user.id, name: user.name, email: user.email, role: user.role } 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Admin Login error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
