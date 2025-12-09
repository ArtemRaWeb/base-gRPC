import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import path from "path";

const PROTO_PATH = path.join(__dirname, "translation.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const translationProto = grpc.loadPackageDefinition(packageDefinition)
  .translation as any;

const translations: Record<string, Record<string, string>> = {
  en: {
    welcome: "Welcome",
    goodbye: "Goodbye",
    hello: "Hello",
  },
  ru: {
    welcome: "Добро пожаловать",
    goodbye: "До свидания",
    hello: "Привет",
  },
  fr: {
    welcome: "Bienvenue",
    goodbye: "Au revoir",
    hello: "Bonjour",
  },
};

function getTranslations(call: any, callback: any) {
  const { keys, language } = call.request;

  const result = keys.map((key: string) => ({
    key: key,
    value: translations[language]?.[key] || `Missing ${key}`,
  }));

  callback(null, { translations: result });
}

function main() {
  const server = new grpc.Server();

  server.addService(translationProto.TranslationService.service, {
    GetTranslations: getTranslations,
  });

  const address = "0.0.0.0:50051";
  server.bindAsync(
    address,
    grpc.ServerCredentials.createInsecure(),
    (err: Error | null, port: number) => {
      if (err) {
        console.error(`Server binding error: ${err.message}`);
        return;
      }
      console.log(`Server running at http://${address}`);
      server.start();
    }
  );
}

main();
