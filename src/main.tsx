import { createRoot } from "react-dom/client";
import { datadogRum } from '@datadog/browser-rum';
import { reactPlugin } from '@datadog/browser-rum-react';
import App from "./App.tsx";
import "./index.css";

// TODO: Replace with your Uppingham Hopper Datadog RUM credentials (or set via Vite env vars)
const DATADOG_APPLICATION_ID = import.meta.env.VITE_DATADOG_APPLICATION_ID || "";
const DATADOG_CLIENT_TOKEN = import.meta.env.VITE_DATADOG_CLIENT_TOKEN || "";

if (DATADOG_APPLICATION_ID && DATADOG_CLIENT_TOKEN) {
  datadogRum.init({
    applicationId: DATADOG_APPLICATION_ID,
    clientToken: DATADOG_CLIENT_TOKEN,
    site: 'datadoghq.com',
    service: 'Uppingham-Hopper',
    env: 'prod',
    version: '1.0.0',
    sessionSampleRate: 100,
    sessionReplaySampleRate: 20,
    trackResources: true,
    trackUserInteractions: true,
    trackLongTasks: true,
    plugins: [reactPlugin({ router: false })],
  });
}

createRoot(document.getElementById("root")!).render(<App />);
