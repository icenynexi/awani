# Firebase Functions Setup

This directory contains Firebase Cloud Functions for the Christina website.

## Environment Variables

Create a `.env` file in the functions directory with the following variables:

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=voltageandvibes-57982

# MailerSend Configuration
MAILERSEND_API_TOKEN=your_mailersend_api_token_here
MAILERSEND_FROM_EMAIL=noreply@voltageandvibes.com
MAILERSEND_FROM_NAME=Christina

# Email Configuration
CONTACT_EMAIL=voltageandvibes@gmail.com
SITE_URL=https://voltageandvibes.com
```

## Getting Your MailerSend API Token

1. Sign up for a MailerSend account at https://www.mailersend.com/
2. Go to your dashboard and navigate to API Tokens
3. Create a new API token with email sending permissions
4. Copy the token and add it to your `.env` file

## Deploying Functions

```bash
# Install dependencies
npm install

# Deploy all functions
firebase deploy --only functions

# Deploy specific function
firebase deploy --only functions:sendContactEmail
```

## Local Development

```bash
# Start the Firebase emulator
firebase emulators:start --only functions

# Or use the Firebase CLI to test functions locally
firebase functions:shell
```

## Available Functions

### sendContactEmail

Handles contact form submissions and sends emails via MailerSend.

**Input:**
```typescript
{
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}
```

**Output:**
```typescript
{
  success: boolean;
  message: string;
  messageId?: string;
}
```
