import fs from "fs";
import path from "path";
import { initializeApp, cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";

const serviceAccountPath = path.resolve(
  __dirname,
  "../../firebase-service-account.json",
);

try {
  const serviceAccount = JSON.parse(
    fs.readFileSync(serviceAccountPath, "utf8"),
  );
  initializeApp({
    credential: cert(serviceAccount),
  });
} catch (error) {
  console.warn(
    "⚠️ Firebase service account file not found. Push notifications will fail.",
  );
}

export const messaging = getMessaging();
