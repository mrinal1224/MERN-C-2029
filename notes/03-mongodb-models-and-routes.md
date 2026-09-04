# 03 — MongoDB Models & Routes

## Commit

`4e96f02661088b599014f664ea595379d1f12182` — **Models and Routes**.

This commit introduces the product data layer and wires a product router into the Express application. The commit creates `ProductModel.js`, `productRoutes.js`, adds `express.json()`, and mounts the router at `/api/products`. fileciteturn9file0L3-L19

## 1. Schema → Model

The product schema defines:

```js
product_name: { type: String, required: true }
price:       { type: Number, required: true }
description: { type: String }
ratings:     { type: Number }
isInStock:   { type: Boolean, required: true }
```

A schema describes document structure and validation rules. A model is created from the schema:

```js
const ProductModel = mongoose.model('product', productSchema);
```

The application should use the model for database operations rather than directly manipulating MongoDB documents.

## 2. Router

The commit creates an Express router and exposes a product creation endpoint:

```js
router.post('/create', async (req, res) => {
  // create ProductModel document
});
```

The main application mounts this router:

```js
app.use('/api/products', productRoutes);
```

Therefore the complete endpoint becomes:

```text
POST /api/products/create
```

This is an important routing concept: the router's local path is combined with the mount path from the application.

## 3. JSON middleware

The application registers:

```js
app.use(express.json());
```

That middleware parses JSON request bodies so the route can access values through `req.body`.

## 4. First database-backed API

The creation handler maps body fields into `ProductModel.create()`:

```js
await ProductModel.create({
  product_name: req.body.product_name,
  price: req.body.price,
  description: req.body.description,
  ratings: req.body.ratings,
  isInStock: req.body.isInStock
});
```

The important flow is:

```text
HTTP request
   ↓
express.json()
   ↓
router
   ↓
controller/handler
   ↓
Mongoose Model
   ↓
MongoDB
```

## Common bugs

### `req.body` is undefined

Usually `express.json()` is missing or registered after the route.

### Wrong endpoint URL

Students may call `/create` while the actual mounted route is `/api/products/create`.

### Schema validation failure

Missing required fields such as `product_name`, `price`, or `isInStock` cause Mongoose validation errors.

### Import/path mismatch

On case-sensitive filesystems, `ProductModel.js` and `productmodel.js` are different filenames.

## Practice

1. Predict the complete URL for the router's `POST /create` route.
2. Why does `express.json()` belong before the router registration?
3. Add a `GET /getAll` route that returns every product.
4. Add validation so `price` cannot be negative.
