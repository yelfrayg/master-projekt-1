import fs from "fs";
import { Agent, fetch as undiciFetch } from "undici";
import dotenv from "dotenv";
import { XmltoJson } from "./parse"

dotenv.config();

const P12_PASSWORD = process.env.P12_PASSWORD;

const dispatcher = new Agent({
    connect: {
        pfx: fs.readFileSync("../../secrets/certificate.p12"),
        passphrase: P12_PASSWORD,
    },
});

export async function callApi() {
  const res = await undiciFetch('https://mobilithek.info:8443/mobilithek/api/v1.0/subscription/1056633257696382976/clientPullService?subscriptionID=1056633257696382976', {
    dispatcher,
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  }

  const xmlString = await res.text();
  return XmltoJson(xmlString);
}

callApi()
  .then((data) => console.log('OK:', data))
  .catch((err) => console.error('FEHLER:', err));