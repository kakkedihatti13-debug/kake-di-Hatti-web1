# Kakke Di Hatti - API Documentation

## Base URL
```
https://api.kakkedihatti.com/api
```

## Authentication
All endpoints except `/auth/*` require JWT token in header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
```
POST /auth/register

Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123"
}

Response:
{
  "message": "User registered successfully",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "..."
}
```

### Login
```
POST /auth/login

Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "user": { ... },
  "token": "..."
}
```

### OTP Login
```
POST /auth/otp-login

Request:
{
  "phone": "9876543210",
  "otp": "123456"
}

Response:
{
  "message": "Login successful",
  "user": { ... },
  "token": "..."
}
```

---

## Menu Endpoints

### Get All Foods
```
GET /menu?category=paneer&search=butter&sort=-popular

Response:
[
  {
    "_id": "...",
    "name": "Butter Paneer",
    "price": 320,
    "rating": 4.8,
    "image": "...",
    ...
  }
]
```

### Get Food by ID
```
GET /menu/:id

Response:
{
  "_id": "...",
  "name": "Butter Chicken",
  "description": "...",
  "price": 450,
  "nutrition": { ... },
  ...
}
```

### Get Recommendations
```
GET /menu/recommendations/:userId

Response:
[
  { ... },
  { ... }
]
```

---

## Order Endpoints

### Create Order
```
POST /orders/create

Request:
{
  "items": [
    {
      "id": "food_id",
      "name": "Butter Chicken",
      "price": 450,
      "quantity": 1
    }
  ],
  "deliveryAddress": {
    "address": "123 Main St",
    "lat": 28.6139,
    "lng": 77.2090,
    "phone": "9876543210"
  },
  "paymentMethod": "upi",
  "specialInstructions": "Less spicy"
}

Response:
{
  "message": "Order created successfully",
  "order": {
    "id": "...",
    "status": "pending",
    "totalAmount": 495,
    "estimatedDeliveryTime": "..."
  }
}
```

### Get User Orders
```
GET /orders/user/:userId

Response:
[
  {
    "_id": "...",
    "status": "delivered",
    "finalAmount": 495,
    "createdAt": "..."
  }
]
```

### Get Order Details
```
GET /orders/:orderId

Response:
{
  "_id": "...",
  "items": [ ... ],
  "status": "out-for-delivery",
  "deliveryAddress": { ... },
  ...
}
```

### Update Order Status
```
PUT /orders/:orderId/status

Request:
{
  "status": "cooking"
}

Response:
{
  "message": "Order updated",
  "order": { ... }
}
```

---

## Payment Endpoints

### Create Payment Order
```
POST /payments/create-order

Request:
{
  "orderId": "...",
  "amount": 495
}

Response:
{
  "orderId": "razorpay_order_id",
  "amount": 49500,
  "currency": "INR"
}
```

### Verify Payment
```
POST /payments/verify

Request:
{
  "orderId": "...",
  "razorpayOrderId": "...",
  "razorpayPaymentId": "...",
  "razorpaySignature": "..."
}

Response:
{
  "message": "Payment verified successfully"
}
```

---

## Loyalty Endpoints

### Get Loyalty Details
```
GET /loyalty/:userId

Response:
{
  "_id": "...",
  "userId": "...",
  "kakkeCoins": 1250,
  "tier": "gold",
  "transactions": [ ... ]
}
```

### Redeem Coins
```
POST /loyalty/redeem

Request:
{
  "userId": "...",
  "coinsToRedeem": 100
}

Response:
{
  "message": "Coins redeemed successfully",
  "remainingCoins": 1150,
  "discountAmount": 50
}
```

---

## Error Handling

All errors follow this format:
```json
{
  "error": "Error message",
  "statusCode": 400
}
```

Common status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `404`: Not Found
- `500`: Server Error

---

## Rate Limiting

- 100 requests per 15 minutes per IP
- 1000 requests per hour per user

---

## Webhooks

### Order Status Update
```
POST /webhooks/order-status
X-Signature: <hmac_sha256>

{
  "orderId": "...",
  "status": "delivered",
  "timestamp": "..."
}
```
