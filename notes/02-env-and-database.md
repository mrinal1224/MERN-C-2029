# 02 — Environment Variables & MongoDB Connection

## What changed

The project moved the MongoDB connection string out of application code and into an environment variable. The repository also adds `.env` to `.gitignore` in the relevant commit.

The server uses:

```js
require('dotenv').config();

mongoose.connect(process.env.dbURL)
  .then(() => console.log('Connection to DB OK'))
  .catch((error) => console.log(error));
```

The actual commit also shows the earlier state where a database URL was directly present in source. That is useful as a security lesson: once a secret is committed, deleting it from the latest file does not erase it from Git history.

## Environment variables

A `.env` file is typically used locally:

```env
dbURL=mongodb+srv://<user>:<password>@<cluster>/<database>
```

The application reads it through `process.env.dbURL`.

### Why this matters

Environment variables separate **configuration/secrets** from source code. This makes it easier to use different databases in development, testing and production without changing application logic.

### `.gitignore`

The repository adds `.env` to `.gitignore`, preventing the local file from being tracked in normal Git workflows.

## MongoDB + Mongoose mental model

MongoDB stores documents inside collections. Mongoose sits between application code and MongoDB and gives us schemas, models, validation and convenient CRUD APIs.

Connection flow:

```text
Express application
       |
       v
    Mongoose
       |
       v
 MongoDB Atlas
```

`mongoose.connect()` returns a Promise, so the application can react to successful or failed connection attempts.

## Common connection failures

### Authentication failed

Usually an incorrect username/password or an incorrectly encoded password in the URI.

### Network access / IP issue

MongoDB Atlas must allow the client's network address according to the cluster's access rules.

### Wrong database URL variable

If `process.env.dbURL` is undefined, `mongoose.connect()` cannot establish the intended connection.

### Server starts before DB is ready

A robust application should decide explicitly whether the HTTP server should start only after the database connection is established. This repository's teaching version is intentionally simple; discuss this trade-off with students.

## Security rule

Never paste real production credentials into a public repository. If credentials were committed, rotate them rather than assuming that deleting the file is enough.

## Practice

1. Explain why `.env` is useful but is not itself a complete security system.
2. What does `process.env.dbURL` evaluate to when the environment variable is missing?
3. Rewrite the connection using `async/await` and `try/catch`.
4. Explain why changing a password in MongoDB Atlas is necessary after a real credential leak.
