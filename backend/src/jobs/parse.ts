import { readFileSync, writeFileSync } from "node:fs";
import { XMLParser } from "fast-xml-parser";

const parser = new XMLParser({
  ignoreAttributes: false,   
  attributeNamePrefix: "@_", // Kennzeichnung von Attributen mit einem Präfix
});

export function XmltoJson(xmlString: string): any {
    console.log(parser.parse(xmlString));
    // Output in Datei schreiben
    writeFileSync("output.json", JSON.stringify(parser.parse(xmlString), null, 2));
}