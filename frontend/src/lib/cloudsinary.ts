import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export const getSignedImage = (publicId: string) => {
  const url = cloudinary.url(publicId, {
    type: 'authenticated', 
    sign_url: true,      
    secure: true,
    width: 800,
    crop: 'limit'
  });

  return url;
};