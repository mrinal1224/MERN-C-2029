# 05 — Read & Update CRUD Operations

## Commit

`489ff7dd7324d5c4ac43bcfaab2a9e43c5c08b57` — **Model Routes Controllers**.

This commit completes the read-all flow and adds product update functionality. The controller gains `getAllProducts` using `ProductModel.find()` and `updateProduct` using `ProductModel.findByIdAndUpdate(req.params.id, req.body)`. The router wires these to `GET /getAll` and `PUT /update/:id`. fileciteturn13file0L3-L15

## 1. GET all products

Controller:

```js
exports.getAllProducts = async function (req, res) {
  const products = await ProductModel.find();
  res.send(products);
};
```

`find()` retrieves matching documents; with no filter it returns all products.

Route:

```js
router.get('/getAll', getAllProducts);
```

Because the router is mounted at `/api/products`, the complete endpoint is:

```text
GET /api/products/getAll
```

## 2. PUT update

The controller reads the ID from the URL and the new values from the body:

```js
exports.updateProduct = async function (req, res) {
  await ProductModel.findByIdAndUpdate(req.params.id, req.body);
  res.send('Product Updated');
};
```

For a request such as:

```http
PUT /api/products/update/64abc...
Content-Type: application/json

{
  "price": 999,
  "isInStock": false
}
```

Express gives us:

```js
req.params.id // "64abc..."
req.body     // { price: 999, isInStock: false }
```

## 3. What PUT/PATCH means here

The teaching code uses `PUT`, but the actual update shape may resemble a partial update because the body can contain only selected fields. This is a useful point to discuss with students:

- PUT is conventionally associated with replacing a resource representation.
- PATCH is conventionally associated with partial modification.
- In real APIs, choose and document the semantics explicitly.

## 4. Important improvement opportunities

The current controller does not:

- verify that the product exists
- return the updated document
- validate the incoming update payload explicitly
- handle malformed MongoDB IDs with a useful client response
- wrap database errors in controlled HTTP responses

A more production-ready pattern could be:

```js
const updatedProduct = await ProductModel.findByIdAndUpdate(
  req.params.id,
  req.body,
  { new: true, runValidators: true }
);

if (!updatedProduct) {
  return res.status(404).json({ message: 'Product not found' });
}

res.json(updatedProduct);
```

The exact options and validation strategy should be chosen deliberately for the API contract.

## 5. Delete is intentionally next

The controller ends with a comment indicating that the delete product route still needs to be written. This makes the natural next exercise `DELETE /api/products/delete/:id`.

## Common bugs

### Double response

As in earlier classes, once an early response is sent, return from the handler. Otherwise code may attempt to send a second response.

### Invalid ID

`findByIdAndUpdate()` can fail when the supplied ID cannot be cast to the expected MongoDB ObjectId format. Handle this with validation/error middleware rather than exposing an opaque server error.

### "Updated" but nothing changed

`findByIdAndUpdate()` may return `null` if no matching document exists. Do not blindly return success without checking the result in a production API.

### Update validation

Mongoose validation behavior for updates should be considered explicitly; using options such as `runValidators: true` can make update operations enforce schema validators.

## Practice

1. Write a `GET /api/products/:id` endpoint.
2. Modify `updateProduct` to return the updated document.
3. Return `404` when the product ID does not exist.
4. Add a delete controller and route.
5. Compare PUT and PATCH using a concrete product example.
6. Design one centralized Express error-handling middleware for database errors.
