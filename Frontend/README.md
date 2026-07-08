# AI Grader Frontend

React, TypeScript, Vite, and Microsoft Authentication Library (MSAL).

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create local environment values:

   ```bash
   cp .env.example .env.local
   ```

3. Set `VITE_AZURE_CLIENT_ID` and `VITE_AZURE_TENANT_ID` from your Microsoft Entra app registration.

4. Register `http://localhost:3000` as a Single-page application redirect URI in Microsoft Entra.

5. Run the app:

   ```bash
   npm run dev
   ```

## MSAL Settings

- `VITE_AZURE_CLIENT_ID`: Application/client ID.
- `VITE_AZURE_TENANT_ID`: Directory/tenant ID. Defaults to `common` when omitted.
- `VITE_AZURE_AUTHORITY`: Optional full authority URL. Overrides tenant ID.
- `VITE_AZURE_REDIRECT_URI`: Redirect URI. Defaults to the current origin.
- `VITE_AZURE_POST_LOGOUT_REDIRECT_URI`: Post logout redirect URI. Defaults to the current origin.
- `VITE_AZURE_SCOPES`: Comma-separated login scopes, such as `User.Read`.
- `VITE_AZURE_KNOWN_AUTHORITIES`: Comma-separated authorities for external tenants or custom domains.
