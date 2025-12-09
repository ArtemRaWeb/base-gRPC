# base-gRPC

This is a simple implementation of a gRPC client/server project that provides translation services. The server manages translation data for multiple languages, and the client can request translations for specific keys and languages.

## Overview

- **Server**: Provides a translation service that handles requests for translated text
- **Client**: Connects to the server and requests translations for specified keys and languages
- **Protocol**: Uses gRPC with Protocol Buffers (`translation.proto`) for efficient communication

## Prerequisites

Before running the server and client, ensure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

## Project Structure

- `server.ts` - The gRPC server that handles translation requests
- `client.ts` - The gRPC client that sends translation requests to the server
- `translation.proto` - Protocol Buffer definition for the translation service
- `package.json` - Project dependencies and scripts
- `tsconfig.json` - TypeScript configuration

## Running the Server

1. Start the gRPC server by running:

```bash
npx ts-node ./server.ts
```

The server will start on `localhost:50051` and listen for incoming client requests.

**Expected output:**
```
Server running at http://localhost:50051
```

## Running the Client

In a separate terminal window, run the client:

```bash
npx ts-node ./client.ts
```

The client will connect to the server and request translations for the keys `"welcome"`, `"goodbye"`, and `"hello"` in French. 

**Expected output:**
```
Translations: [
  { key: 'welcome', value: 'Bienvenue' },
  { key: 'goodbye', value: 'Au revoir' },
  { key: 'hello', value: 'Bonjour' }
]
```

## How It Works

### Server (`server.ts`)

The server:
1. Loads the `translation.proto` file to define the gRPC service
2. Stores translation data for three languages: English (en), Russian (ru), and French (fr)
3. Implements the `GetTranslations` RPC method that:
   - Receives a list of keys and a language code
   - Returns the corresponding translations for that language
   - Returns "Missing {key}" if a translation doesn't exist

### Client (`client.ts`)

The client:
1. Loads the same `translation.proto` file
2. Connects to the server at `localhost:50051`
3. Calls the `GetTranslations` RPC method with:
   - Keys: `["welcome", "goodbye", "hello"]`
   - Language: `"fr"` (French)
4. Displays the returned translations

## Supported Languages

The server currently supports translations for:
- **en** - English
- **ru** - Russian  
- **fr** - French

Available translation keys: `welcome`, `goodbye`, `hello`

## Customization

To add more translations or modify existing ones, edit the `translations` object in `server.ts`:

```typescript
const translations: Record<string, Record<string, string>> = {
  en: { /* English translations */ },
  ru: { /* Russian translations */ },
  fr: { /* French translations */ },
  // Add more languages here
};
```