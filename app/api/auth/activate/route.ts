import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    try {
        const { email, activationKey } = await req.json();

        if (!email || !activationKey) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        // Fetch user
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();

        if (error || !user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        if (user.status === 'active') {
            return NextResponse.json({ message: 'Account already active' }, { status: 400 });
        }

        // Check activation key
        // Note: In real app, consider hashing the key or using secure comparison.
        // Here we compare with stored key.
        if (user.activation_key !== activationKey) {
            return NextResponse.json({ message: 'Invalid activation key' }, { status: 403 });
        }

        // Update status
        const { error: updateError } = await supabase
            .from('users')
            .update({ status: 'active', activation_key: null }) // Clear key after use
            .eq('id', user.id);

        if (updateError) {
            return NextResponse.json({ message: 'Update failed' }, { status: 500 });
        }

        return NextResponse.json({ message: 'Account activated' }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message || 'Server error' }, { status: 500 });
    }
}
