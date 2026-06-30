import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImageBase64(
  base64Data: string,
  folder: string
): Promise<string> {
  const result = await cloudinary.uploader.upload(base64Data, {
    folder: `the-graphic-studio/${folder}`,
    resource_type: "auto",
  });
  return result.secure_url;
}

export default cloudinary;
