import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import nodemailer from 'nodemailer';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, studentClass, mainstream, program, address, message } = body;

    // Basic validation
    if (!name || !phone || !studentClass || !program || !address) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    // 1. Save to Database using Prisma
    const enrollment = await prisma.enrollment.create({
      data: {
        name,
        email,
        phone,
        studentClass,
        mainstream,
        program,
        address,
        message,
      },
    });

    // 2. Send Email via Nodemailer (if SMTP settings exist)
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.COUNSELOR_EMAIL) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: `"Enrollment System" <${process.env.SMTP_USER}>`,
        to: process.env.COUNSELOR_EMAIL,
        subject: `New Student Enrollment: ${name}`,
        html: `
          <h2>New Student Enrollment Received</h2>
          <p>A new student has submitted an enrollment request. Here are their details:</p>
          <table border="1" cellpadding="10" cellspacing="0" style="border-collapse: collapse; width: 100%; max-width: 600px;">
            <tr><td style="background-color: #f8f9fa;"><b>Name</b></td><td>${name}</td></tr>
            <tr><td style="background-color: #f8f9fa;"><b>Email</b></td><td>${email || 'N/A'}</td></tr>
            <tr><td style="background-color: #f8f9fa;"><b>Phone</b></td><td>${phone}</td></tr>
            <tr><td style="background-color: #f8f9fa;"><b>Class</b></td><td>${studentClass}</td></tr>
            <tr><td style="background-color: #f8f9fa;"><b>Mainstream</b></td><td>${mainstream || 'N/A'}</td></tr>
            <tr><td style="background-color: #f8f9fa;"><b>Program</b></td><td>${program}</td></tr>
            <tr><td style="background-color: #f8f9fa;"><b>Address</b></td><td>${address}</td></tr>
            <tr><td style="background-color: #f8f9fa;"><b>Message</b></td><td>${message || 'N/A'}</td></tr>
          </table>
          <br/>
          <p>This message was sent automatically from your website.</p>
        `,
      };

      // Send mail, but do not strictly await/block on failure so the user still gets a success message if DB succeeds
      transporter.sendMail(mailOptions).catch(err => {
        console.error('SMTP Email Error:', err);
      });
    } else {
      console.warn('SMTP settings are missing in .env. Email was not sent.');
    }

    return NextResponse.json(
      { message: 'Enrollment successful', data: enrollment },
      { status: 201 }
    );
  } catch (error) {
    console.error('Enrollment error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
