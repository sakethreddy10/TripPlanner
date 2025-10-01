import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // This is a mock authentication.
    // In a real app, you would validate the credentials against a database.
    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required.' }, { status: 400 });
    }

    if (password === 'password') { // Simulate successful login with a simple password
        const user = {
            firstName: 'John',
            email: email,
        };
        return NextResponse.json({ message: 'Login successful', user }, { status: 200 });
    } else {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }

  } catch (error) {
    return NextResponse.json({ message: 'An unexpected error occurred.' }, { status: 500 });
  }
}

    