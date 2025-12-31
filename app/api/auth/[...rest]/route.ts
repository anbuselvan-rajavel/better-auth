import { auth } from "@/lib/auth"; // Adjust path to your auth.ts location
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);

// Add runtime configuration for Next.js 16
export const runtime = 'nodejs';