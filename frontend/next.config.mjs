/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
    MESSAGING_SENDER_ID: process.env.MESSAGING_SENDER_ID,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
    SERVER: process.env.SERVER
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
        // hostname: "https://res.cloudinary.com",
        port: "",
        pathname: `/**`, // Permite cualquier ruta dentro de este dominio
      },
    ],
  },
  sassOptions: {
    additionalData: `@use "@/styles/_variables" as *;\n@use "@/styles/_mixins" as *;\n`,
  },
};

export default nextConfig;
