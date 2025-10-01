import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { firstName, lastName, email, password } = await request.json();

    // This is a mock registration.
    // In a real app, you'd save the user to a database.
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
    }

     // Simulate successful registration
    const user = {
      firstName: firstName,
      email: email,
    };

    return NextResponse.json({ message: 'Registration successful', user }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ message: 'An unexpected error occurred.' }, { status: 500 });
  }
}

    