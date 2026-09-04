# 01 — Project Setup & Node Foundation

## Commit

`489ff7dd...` is the latest commit currently in the repository history, while the earliest commits build the Node/Express foundation. This note groups the foundation ideas students need before the database layers.

## What you should understand

Node.js lets us execute JavaScript outside the browser. The important mental model is that browser JavaScript gets browser APIs such as `window` and `document`, while Node provides server/runtime APIs such as filesystem and networking APIs.

### 1. CommonJS modules

The project uses:

```js
const express = require('express');
const mongoose = require('mongoose');
```

`require()` loads a module and returns its exported value. Files in the project can expose reusable code with `module.exports`.

### 2. The server lifecycle

A minimal Node server eventually reaches:

```js
app.listen(8005, () => {
  console.log('Server Started');
});
```

Think of this as opening a TCP/HTTP door and waiting for requests. The callback tells us the server successfully started listening.

### 3. Why Express appears

Raw Node's `http` module can build a server, but route matching, body parsing, and response helpers quickly become repetitive. Express provides the application/router layer on top of Node's HTTP primitives.

## Teaching progression

Start by showing a raw Node server, then move to:

```js
const app = express();
```

From there introduce:

- middleware
- routes
- route parameters
- JSON bodies
- routers
- controllers

## Common beginner bugs

### Starting the wrong file

If `package.json` points to one entry file but the student runs another file, the expected routes may not exist.

### Port already in use

`EADDRINUSE` usually means another process is already listening on the same port. Stop the old Node process or choose another port.

### Module not found

Run `npm install` in the directory containing `package.json` and verify the import path and filename casing.

## Practice

1. Explain the difference between Node runtime APIs and browser APIs.
2. Why does `app.listen()` keep the process alive?
3. Write a tiny Express server with `/` and `/health` routes.
4. Add a `404` fallback for unknown routes.
