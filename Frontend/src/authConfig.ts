import { LogLevel, type Configuration, type RedirectRequest } from "@azure/msal-browser";

const placeholderClientId = "07c83599-7f02-4b15-a233-4e9580f641b9";

const trimEnv = (value: string | undefined) => value?.trim();

const parseCsv = (value: string | undefined) =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const configuredClientId = trimEnv(import.meta.env.VITE_AZURE_CLIENT_ID);
const tenantId = trimEnv(import.meta.env.VITE_AZURE_TENANT_ID) || "common";
const authority =
  trimEnv(import.meta.env.VITE_AZURE_AUTHORITY) ||
  `https://login.microsoftonline.com/${tenantId}`;
const knownAuthorities = parseCsv(import.meta.env.VITE_AZURE_KNOWN_AUTHORITIES);

export const isMsalConfigured = Boolean(configuredClientId);

export const msalConfig: Configuration = {
  auth: {
    clientId: configuredClientId || placeholderClientId,
    authority,
    redirectUri: trimEnv(import.meta.env.VITE_AZURE_REDIRECT_URI) || window.location.origin,
    postLogoutRedirectUri:
      trimEnv(import.meta.env.VITE_AZURE_POST_LOGOUT_REDIRECT_URI) || window.location.origin,
    ...(knownAuthorities.length > 0 ? { knownAuthorities } : {})
  },
  cache: {
    cacheLocation: "sessionStorage"
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) {
          return;
        }

        switch (level) {
          case LogLevel.Error:
            console.error(message);
            return;
          case LogLevel.Warning:
            console.warn(message);
            return;
          case LogLevel.Info:
            console.info(message);
            return;
          case LogLevel.Verbose:
            console.debug(message);
            return;
          default:
            return;
        }
      }
    }
  }
};

export const loginRequest: RedirectRequest = {
  scopes: parseCsv(import.meta.env.VITE_AZURE_SCOPES)
};
