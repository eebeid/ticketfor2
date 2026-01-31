'use server'

import { addTrip } from '@/data/mock'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createTripAction(formData: FormData) {
    const rawFormData = {
        destination: formData.get('destination'),
        region: formData.get('region'),
        dates: formData.get('dates'),
        type: formData.getAll('type'), // Capture multiple types
        pace: formData.get('pace'),
        budget: formData.get('budget'),
        description: formData.get('description'),
        seeking: formData.get('seeking'),
    }

    // Validate data here if needed

    addTrip(rawFormData)

    revalidatePath('/trips')
    redirect('/trips')
}

import { updateUser } from '@/data/mock'

export async function updateProfileAction(formData: FormData) {
    const rawFormData = {
        name: formData.get('name'),
        location: formData.get('location'),
        bio: formData.get('bio'),
        travelStyle: formData.get('travelStyle'),
        age: parseInt(formData.get('age') as string)
    }

    updateUser('u1', rawFormData) // Mock user ID

    revalidatePath('/profile')
    redirect('/profile')
}

import { joinTrip } from '@/data/mock'

export async function joinTripAction(formData: FormData) {
    const tripId = formData.get('tripId') as string;
    // For MVP, we'll assume the logged-in user is 'u1'. 
    // In a real app this comes from session.
    // However, if the trip creator is 'u1', we might want to simulate 'u2' joining?
    // Let's just stick to 'u1' joining for now to see it in "My Profile".
    const userId = 'u1';

    joinTrip(userId, tripId);

    revalidatePath('/trips');
    revalidatePath('/profile');
    redirect('/profile');
}
