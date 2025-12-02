/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY: string
  readonly VITE_FIREBASE_AUTH_DOMAIN: string
  readonly VITE_FIREBASE_PROJECT_ID: string
  readonly VITE_FIREBASE_STORAGE_BUCKET: string
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string
  readonly VITE_FIREBASE_APP_ID: string
  readonly VITE_FIREBASE_MEASUREMENT_ID?: string
  readonly VITE_FIREBASE_RTDB?: string
  readonly VITE_CLIENT_ID?: string
  readonly VITE_USE_FIREBASE_EMULATOR?: string
  readonly VITE_APP_ENV: string
  readonly VITE_APP_NAME: string
  readonly VITE_APP_VERSION: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_FIREBASE_FUNCTIONS_BASE_URL?: string
  readonly VITE_FIREBASE_FUNCTIONS?: string
  readonly VITE_CONTACT_EMAIL_FUNCTION_URL?: string
  readonly VITE_SCHEDULE_CALL_FUNCTION_URL?: string
  readonly VITE_ENVIRONMENT?: string
}

declare global {
  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}
