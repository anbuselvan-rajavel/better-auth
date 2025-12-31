import { betterAuth } from 'better-auth';
import { magicLink } from 'better-auth/plugins';
import { nextCookies } from 'better-auth/next-js';
import { sendMagicLinkEmail } from './email';

export const auth = betterAuth({
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!
        },
        linkedin: {
            clientId: process.env.LINKEDIN_CLIENT_ID!,
            clientSecret: process.env.LINKEDIN_CLIENT_SECRET!
        }
    },
    plugins: [
        magicLink({
            async sendMagicLink(data) {
                try {
                    await sendMagicLinkEmail({
                        email: data.email,
                        url: data.url,
                        token: data.token
                    });
                    console.log(`Magic link sent successfully to ${data.email}`);
                } catch (error) {
                    console.error('Failed to send magic link:', error);
                    throw error;
                }
            },
        }),
        nextCookies() // Important for Next.js cookie handling
    ],
    /** 
     * Important: If no database is provided, user data will be stored in memory.
     * Make sure to provide a database to persist user data in production.
     * 
     * Example with PostgreSQL:
     * database: {
     *   provider: "postgresql",
     *   url: process.env.DATABASE_URL
     * }
     */
});