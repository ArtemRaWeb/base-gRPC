import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import path from "path";

const PROTO_PATH = path.join(__dirname, "translation.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const translationProto = grpc.loadPackageDefinition(packageDefinition)
  .translation as any;

const client = new translationProto.TranslationService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

function fetchTranslations(keys: string[], language: string) {
  return new Promise((resolve, reject) => {
    client.getTranslations(
      { keys, language },
      (error: Error | null, response: any) => {
        if (error) {
          reject(error);
        } else {
          resolve(response.translations);
        }
      }
    );
  });
}

async function main() {
  try {
    const result = await fetchTranslations(
      ["welcome", "goodbye", "hello"],
      "fr"
    );
    console.log("Translations:", result);
  } catch (error) {
    console.error("Error fetching translations:", error);
  }
}

main();
