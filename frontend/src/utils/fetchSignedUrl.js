'use server' 

import { getSignedImage } from '@/lib/cloudsinary'; 

export async function fetchSignedUrl(publicId) {
    const url = getSignedImage(publicId);
    return url;
}