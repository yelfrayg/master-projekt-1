import { readFileSync, writeFileSync } from "node:fs";
import { XMLParser } from "fast-xml-parser";

const xmlDynamic = readFileSync("dataDynamic.xml", "utf-8");
const xmlStatic = readFileSync("dataStatic.xml", "utf-8");

const parser = new XMLParser({
  ignoreAttributes: false,   
  attributeNamePrefix: "@_", // Kennzeichnung von Attributen mit einem Präfix
});

const resultDynamic = parser.parse(xmlDynamic);
const resultStatic = parser.parse(xmlStatic);

console.log(resultDynamic);
console.log(resultStatic);
writeFileSync("outputDynamic.json", JSON.stringify(resultDynamic, null, 2));
writeFileSync("outputStatic.json", JSON.stringify(resultStatic, null, 2));