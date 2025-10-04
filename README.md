# E-Commerce Backend

## Endpoints

### Products
- GET /api/products
  - Query params:
    - limit (default: 10)
    - page (default: 1)
    - sort (asc|desc)
    - query (category|available)
    
### Carts
- GET /api/carts/:cid
- POST /api/carts/:cid/products/:pid
- PUT /api/carts/:cid
- DELETE /api/carts/:cid

