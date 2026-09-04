# 04 — MVC: Controllers & Separation of Concerns

## Commit

`3d81a488a6fc11284d9670e5143850c9cb01d053` — `push`.

The route previously contained database-writing logic. This commit extracts product creation into `controllers/productControllers.js` and changes the route to point at `createProduct`. fileciteturn8file0L3-L15

## Why controllers?

Without controllers, a route file can become a mixture of:

- URL definitions
- request parsing
- business logic
- database queries
- response formatting

MVC encourages separation:

```text
Route
  ↓
Controller
  ↓
Model
  ↓
Database
```

The route answers **which handler should run?** The controller answers **what should happen?** The model answers **how do we represent/query the data?**

## Before

The route handled the complete operation directly:

```js
router.post('/create', async (req, res) => {
  await ProductModel.create({ ... });
  res.send('Product Created');
});
```

## After

The controller owns the operation:

```js
exports.createProduct = async function (req, res) {
  await ProductModel.create({ ... });
  res.send('Product Created');
};
```

And the route becomes declarative:

```js
router.post('/create', createProduct);
```

This makes the route file easier to scan and allows the same controller to be reused by another route if needed.

## Common beginner confusion

### "Why is `createProduct` passed without parentheses?"

This:

```js
router.post('/create', createProduct);
```

passes the function itself to Express. Express later calls it when a matching request arrives.

This would be wrong for a normal route declaration:

```js
router.post('/create', createProduct());
```

because that executes the function immediately during application setup.

### Destructuring imports

```js
const { createProduct } = require('../controllers/productControllers.js');
```

works because the controller file exports named properties on `exports`.

## Practice

1. Move a hypothetical `getAllProducts` handler into the controller layer.
2. Explain why calling `createProduct()` while defining a route is different from passing `createProduct`.
3. Draw the request flow for `POST /api/products/create`.
4. What code would you move to a service layer if controller logic became very large?
