import fs from "node:fs";
import path from "node:path";
import { XMLParser } from "fast-xml-parser";

// Rohe Struktur nach XMLParser (mit ns3:-Präfixen und @_ für Attribute)
interface RawParkingRecord {
  "@_id"?: string;
  "@_version"?: number | string;
  "@_xsi:type"?: string;
  "ns3:parkingName"?: {
    "ns3:values"?: {
      "ns3:value"?:
        | { "#text": string; "@_lang"?: string }
        | Array<{ "#text": string; "@_lang"?: string }>;
    };
  };
  "ns3:parkingRecordVersionTime"?: string;
  "ns3:parkingNumberOfSpaces"?: number;
  "ns3:parkingLocation"?: {
    "@_xsi:type"?: string;
    "ns3:pointByCoordinates"?: {
      "ns3:pointCoordinates"?: {
        "ns3:latitude"?: number;
        "ns3:longitude"?: number;
      };
    };
  };
  "ns3:parkingLayout"?: string;
}

interface RawXmlRoot {
  "ns3:parkingRecord"?: RawParkingRecord;
}

// Saubere Zielstruktur als JSON-Objekt für den PoC
export interface CleanParkingSite {
  id: string;
  version: string;
  type?: string;
  name: string;
  language?: string;
  versionTime?: string;
  numberOfSpaces?: number;
  location?: {
    latitude?: number;
    longitude?: number;
  };
  layout?: string;
}

function normalizeValueNode(
  node:
    | { "#text": string; "@_lang"?: string }
    | Array<{ "#text": string; "@_lang"?: string }>
    | undefined
): { text?: string; lang?: string } {
  if (!node) return {};
  const first = Array.isArray(node) ? node[0] : node;
  return {
    ...(first?.["#text"] !== undefined ? { text: first["#text"] } : {}),
    ...(first?.["@_lang"] !== undefined ? { lang: first["@_lang"] } : {}),
  };
}

export function parseParkingXmlToJson(xmlFilePath: string): CleanParkingSite {
  const resolvedPath = path.resolve(xmlFilePath);
  const xmlContent = fs.readFileSync(resolvedPath, "utf-8");

  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    parseTagValue: true,
    parseAttributeValue: false, // IDs und Versionen sauber als String behalten
    trimValues: true,
  });

  const parsed = parser.parse(xmlContent) as RawXmlRoot;
  const record = parsed["ns3:parkingRecord"];

  if (!record) {
    throw new Error("Kein <ns3:parkingRecord>-Element im XML gefunden.");
  }
  if (!record["@_id"] || record["@_version"] === undefined) {
    throw new Error("Das <ns3:parkingRecord>-Element benötigt id und version.");
  }

  const nameInfo = normalizeValueNode(record["ns3:parkingName"]?.["ns3:values"]?.["ns3:value"]);
  const coords =
    record["ns3:parkingLocation"]?.["ns3:pointByCoordinates"]?.["ns3:pointCoordinates"];

  const location =
    coords?.["ns3:latitude"] !== undefined || coords?.["ns3:longitude"] !== undefined
      ? {
          ...(coords["ns3:latitude"] !== undefined
            ? { latitude: coords["ns3:latitude"] }
            : {}),
          ...(coords["ns3:longitude"] !== undefined
            ? { longitude: coords["ns3:longitude"] }
            : {}),
        }
      : undefined;

  return {
    id: record["@_id"],
    version: String(record["@_version"]),
    ...(record["@_xsi:type"] !== undefined ? { type: record["@_xsi:type"] } : {}),
    name: nameInfo.text ?? "",
    ...(nameInfo.lang !== undefined ? { language: nameInfo.lang } : {}),
    ...(record["ns3:parkingRecordVersionTime"] !== undefined
      ? { versionTime: record["ns3:parkingRecordVersionTime"] }
      : {}),
    ...(record["ns3:parkingNumberOfSpaces"] !== undefined
      ? { numberOfSpaces: record["ns3:parkingNumberOfSpaces"] }
      : {}),
    ...(location !== undefined ? { location } : {}),
    ...(record["ns3:parkingLayout"] !== undefined
      ? { layout: record["ns3:parkingLayout"] }
      : {}),
  };
}

// --- PoC-Ausführung ---
const inputPath = process.argv[2] ?? path.join(__dirname, "testData.xml");
const outputPath = process.argv[3] ?? "./output.json";

const result = parseParkingXmlToJson(inputPath);

fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), "utf-8");
console.log(JSON.stringify(result, null, 2));