import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
})

/**
 * Uploads a file buffer directly to Cloudinary.
 * @param fileBuffer The raw file buffer from Next.js request.
 * @param folder The folder path under "bioinfo26/" root directory.
 * @param fileName The desired public ID/filename.
 */
export const uploadToCloudinary = async (
  fileBuffer: Buffer,
  folder: string,
  fileName: string
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `bioinfo26/${folder}`,
        public_id: fileName,
        resource_type: 'auto',
        transformation: [
          { quality: 'auto:best' },
          { fetch_format: 'auto' }
        ]
      },
      (error, result) => {
        if (error) return reject(error);
        if (!result) return reject(new Error('Upload returned empty result'));
        resolve(result.secure_url);
      }
    );
    uploadStream.end(fileBuffer);
  });
}

/**
 * Deletes an asset from Cloudinary using its public ID.
 * @param publicId The public ID of the resource to destroy.
 */
export const deleteFromCloudinary = async (publicId: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(publicId, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
  });
}

/**
 * Generates an optimized, responsive URL for a given Cloudinary image.
 */
export const getOptimizedUrl = (
  cloudinaryUrl: string,
  width?: number,
  height?: number
): string => {
  // Extract public ID from the secure url if it contains the full path
  // Or if it is already a public ID, just format it
  return cloudinary.url(cloudinaryUrl, {
    width,
    height,
    crop: width && height ? 'fill' : undefined,
    quality: 'auto',
    fetch_format: 'auto',
    secure: true
  });
}
