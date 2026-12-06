/**
 * Where the VidLash app lives. Dev opens the local app; production opens
 * app.vidlash.si. Set NEXT_PUBLIC_APP_URL to override (e.g. a staging app).
 */
const DEV_APP_URL = "http://localhost:3001";
const PROD_APP_URL = "https://app.vidlash.si";

export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || (process.env.NODE_ENV === "production" ? PROD_APP_URL : DEV_APP_URL)
).replace(/\/+$/, "");

export const SIGNUP_URL = `${APP_URL}/signup`;
export const LOGIN_URL = `${APP_URL}/login`;
