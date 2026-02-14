import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    try {
        const { firstName, lastName, email, password } = await req.json();

        if (!email || !password || !firstName || !lastName) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        // Check if user exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('id')
            .eq('email', email)
            .single();

        if (existingUser) {
            return NextResponse.json({ message: 'User already exists' }, { status: 409 });
        }

        // Hash password
        const hashedPassword = await hash(password, 10);

        // Insert user
        const { error } = await supabase
            .from('users')
            .insert({
                first_name: firstName,
                last_name: lastName,
                email,
                password_hash: hashedPassword,
                status: 'pending',
                role: 'conseiller',
            });

        if (error) {
            console.error('Registration error:', error);
            return NextResponse.json({ message: 'Database error' }, { status: 500 });
        }

        return NextResponse.json({ message: 'User created' }, { status: 201 });
    } catch (error: any) {
        console.error('Registration server error:', error);
        return NextResponse.json({ message: error.message || 'Server error' }, { status: 500 });
    }
}
