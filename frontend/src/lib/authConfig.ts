// Sign-in is bypassed by default so the app is easy to demo.
// To switch Google sign-in back on, set VITE_REQUIRE_AUTH=true in your environment
// (e.g. in Netlify) and redeploy.
export const AUTH_REQUIRED = import.meta.env.VITE_REQUIRE_AUTH === 'true'
