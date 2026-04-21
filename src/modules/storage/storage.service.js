import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
const {
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY,
  AWS_BUCKET_NAME,
  AWS_REGION,
} = process.env;

const s3 = new S3Client({
  region: AWS_REGION,
  credentials: {
    accessKeyId: AWS_ACCESS_KEY_ID,
    secretAccessKey: AWS_SECRET_ACCESS_KEY,
  },
});

export const uploadFileAndGetPdfUrl = async ({
  buffer,
  fileName,
  folder = "general",
  contentType = "application/pdf", // ✅ default PDF
}) => {
  const key = `${folder}/${fileName.endsWith(".pdf") ? fileName : fileName + ".pdf"}`;

  await s3.send(
    new PutObjectCommand({
      Bucket: AWS_BUCKET_NAME,
      Key: key,
      Body: buffer,
      ContentType: contentType,

      // 🔥 IMPORTANT
      ContentDisposition: `inline; filename="${fileName}"`, // or "attachment"
    }),
  );

  return `https://${AWS_BUCKET_NAME}.s3.${AWS_REGION}.amazonaws.com/${key}`;
};
