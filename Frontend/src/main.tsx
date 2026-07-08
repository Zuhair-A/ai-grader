import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  EventType,
  PublicClientApplication,
  type AuthenticationResult,
  type EventMessage
} from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import App from "./App";
import { msalConfig } from "./authConfig";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

const msalInstance = new PublicClientApplication(msalConfig);

const syncActiveAccount = (event: EventMessage) => {
  if (event.eventType === EventType.LOGIN_SUCCESS) {
    const result = event.payload as AuthenticationResult;

    if (result.account) {
      msalInstance.setActiveAccount(result.account);
    }
  }

  if (event.eventType === EventType.LOGOUT_SUCCESS) {
    msalInstance.setActiveAccount(null);
  }
};

async function bootstrap() {
  await msalInstance.initialize();

  const accounts = msalInstance.getAllAccounts();
  if (!msalInstance.getActiveAccount() && accounts.length > 0) {
    msalInstance.setActiveAccount(accounts[0]);
  }

  msalInstance.addEventCallback(syncActiveAccount);

  const rootElement = document.getElementById("root");
  if (!rootElement) {
    throw new Error("Root element not found.");
  }

  createRoot(rootElement).render(
    <StrictMode>
      <MsalProvider instance={msalInstance}>
        <App />
      </MsalProvider>
    </StrictMode>
  );
}

void bootstrap().catch((error) => {
  console.error("Failed to initialize MSAL", error);
});
