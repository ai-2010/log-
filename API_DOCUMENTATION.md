# API Documentation

Complete API reference for the Uzbek Full-Stack Application.

## Base URL

```
http://localhost:3000/api
Production: https://yourdomain.com/api
```

## Authentication

All protected endpoints require a valid JWT token in the `auth-token` cookie or Bearer token in Authorization header.

```typescript
// Token is automatically set in HttpOnly cookie after login
Cookie: auth-token=eyJhbGciOiJIUzI1NiI...

// Or use Authorization header
Authorization: Bearer eyJhbGciOiJIUzI1NiI...
```

## Response Format

All responses follow this format:

```json
{
  "message": "Description of response",
  "data": { /* response data */ },
  "user": { /* user object if applicable */ }
}
```

## Error Responses

```json
{
  "message": "Error description",
  "errors": { /* validation errors if applicable */ }
}
```

HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `429` - Too Many Requests (Rate Limited)
- `500` - Server Error

---

## Authentication Endpoints

### Register New User

Create a new user account.

**Endpoint:** `POST /register`

**Request Body:**
```json
{
  "fullName": "Ali Raxmatov",
  "age": 25,
  "email": "ali@example.com",
  "username": "ali_123",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!"
}
```

**Validation Rules:**
- `fullName`: 2-100 chars, letters and spaces only
- `age`: 13-100 (number)
- `email`: Valid email format, unique
- `username`: 3-20 chars, alphanumeric with `-` and `_`, unique
- `password`: Min 8 chars, uppercase, lowercase, number, special char
- `confirmPassword`: Must match password

**Success Response (201):**
```json
{
  "message": "Ro'yxatdan muvaffaqiyatli o'ttingiz",
  "user": {
    "id": "clp3x4z9k0000",
    "email": "ali@example.com",
    "username": "ali_123",
    "fullName": "Ali Raxmatov",
    "age": 25
  }
}
```

**Error Responses:**
```json
// Email already registered
{
  "message": "Bu email allaqachon ro'yxatdan o'tgan",
  "status": 400
}

// Username already taken
{
  "message": "Bu foydalanuvchi nomi allaqachon olgan",
  "status": 400
}

// Validation failed
{
  "message": "Validatsiya xatosi",
  "status": 400
}

// Rate limited
{
  "message": "Juda ko'p urinishlar. Bir oz kutib ko'ring.",
  "status": 429
}
```

**Rate Limiting:** 5 requests per 15 minutes per IP

---

### Login User

Authenticate and receive JWT token.

**Endpoint:** `POST /login`

**Request Body:**
```json
{
  "emailOrUsername": "ali@example.com",
  "password": "SecurePass123!",
  "rememberMe": true
}
```

**Parameters:**
- `emailOrUsername`: Email or username (string)
- `password`: User's password (string)
- `rememberMe`: Optional, remember login (boolean)

**Success Response (200):**
```json
{
  "message": "Muvaffaqiyatli kirdingiz",
  "user": {
    "id": "clp3x4z9k0000",
    "email": "ali@example.com",
    "username": "ali_123",
    "fullName": "Ali Raxmatov",
    "age": 25
  }
}
```

**Auth Token:** Set automatically in `auth-token` cookie

**Error Responses:**
```json
// Invalid credentials
{
  "message": "Email yoki parol noto'g'ri",
  "status": 401
}

// Validation failed
{
  "message": "Validatsiya xatosi",
  "status": 400
}

// Rate limited
{
  "message": "Juda ko'p noto'g'ri urinishlar. Bir oz kutib ko'ring.",
  "status": 429
}
```

**Rate Limiting:** 10 requests per 15 minutes per IP

---

### Logout User

Invalidate current session and clear auth token.

**Endpoint:** `POST /logout`

**Authentication:** Required

**Request Body:** Empty

**Success Response (200):**
```json
{
  "message": "Muvaffaqiyatli chiqdingiz"
}
```

**Response:** Auth token cookie is cleared

---

## User Endpoints

### Get Current User

Retrieve authenticated user's information.

**Endpoint:** `GET /user`

**Authentication:** Required

**Request Body:** Empty

**Success Response (200):**
```json
{
  "user": {
    "id": "clp3x4z9k0000",
    "email": "ali@example.com",
    "username": "ali_123",
    "fullName": "Ali Raxmatov",
    "age": 25
  }
}
```

**Error Responses:**
```json
// Not authenticated
{
  "message": "Avtentifikatsiya talab etiladi",
  "status": 401
}

// User not found
{
  "message": "Foydalanuvchi topilmadi",
  "status": 404
}
```

---

## Profile Endpoints

### Update Profile

Update user's name and age.

**Endpoint:** `POST /profile/update`

**Authentication:** Required

**Request Body:**
```json
{
  "fullName": "Ali Raxmatov",
  "age": 26
}
```

**Validation Rules:**
- `fullName`: 2-100 chars, letters and spaces only
- `age`: 13-100 (number)

**Success Response (200):**
```json
{
  "message": "Profil muvaffaqiyatli yangilandi",
  "user": {
    "id": "clp3x4z9k0000",
    "email": "ali@example.com",
    "username": "ali_123",
    "fullName": "Ali Raxmatov",
    "age": 26
  }
}
```

**Error Responses:**
```json
// Not authenticated
{
  "message": "Avtentifikatsiya talab etiladi",
  "status": 401
}

// Validation failed
{
  "message": "Validatsiya xatosi",
  "status": 400
}
```

---

### Delete Account

Permanently delete user account and all associated data.

**Endpoint:** `DELETE /profile/delete`

**Authentication:** Required

**Request Body:** Empty

**⚠️ Warning:** This action is irreversible. All user data will be permanently deleted.

**Success Response (200):**
```json
{
  "message": "Hisob muvaffaqiyatli o'chirildi"
}
```

**Response:** Auth token cookie is cleared, user is logged out

**Error Responses:**
```json
// Not authenticated
{
  "message": "Avtentifikatsiya talab etiladi",
  "status": 401
}

// Server error
{
  "message": "Server xatosi yuz berdi",
  "status": 500
}
```

---

## Data Models

### User Object

```typescript
{
  id: string              // Unique identifier
  email: string          // User's email (unique)
  username: string       // Username (unique)
  fullName: string       // User's full name
  age: number            // User's age
  createdAt: Date        // Account creation timestamp
  updatedAt: Date        // Last update timestamp
}
```

Note: Password is never returned in any response.

---

## Rate Limiting

Rate limiting is applied to prevent abuse:

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/register` | 5 attempts | 15 minutes |
| `/login` | 10 attempts | 15 minutes |

**Rate Limit Headers:**
```
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1705276800
```

When rate limited, you receive:
```
HTTP 429 Too Many Requests
{
  "message": "Juda ko'p urinishlar. Bir oz kutib ko'ring."
}
```

---

## Security Headers

All API responses include security headers:

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
```

---

## Example Requests

### cURL

**Register:**
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Ali Raxmatov",
    "age": 25,
    "email": "ali@example.com",
    "username": "ali_123",
    "password": "SecurePass123!",
    "confirmPassword": "SecurePass123!"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "emailOrUsername": "ali@example.com",
    "password": "SecurePass123!"
  }'
```

**Get User:**
```bash
curl http://localhost:3000/api/user \
  -b cookies.txt
```

### JavaScript/Fetch

**Register:**
```javascript
fetch('/api/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    fullName: 'Ali Raxmatov',
    age: 25,
    email: 'ali@example.com',
    username: 'ali_123',
    password: 'SecurePass123!',
    confirmPassword: 'SecurePass123!'
  })
})
.then(r => r.json())
.then(data => console.log(data))
```

**Login:**
```javascript
fetch('/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include', // Important for cookies
  body: JSON.stringify({
    emailOrUsername: 'ali@example.com',
    password: 'SecurePass123!'
  })
})
.then(r => r.json())
.then(data => console.log(data))
```

**Get User:**
```javascript
fetch('/api/user', {
  credentials: 'include'
})
.then(r => r.json())
.then(data => console.log(data.user))
```

### Python

**Register:**
```python
import requests

response = requests.post(
  'http://localhost:3000/api/register',
  json={
    'fullName': 'Ali Raxmatov',
    'age': 25,
    'email': 'ali@example.com',
    'username': 'ali_123',
    'password': 'SecurePass123!',
    'confirmPassword': 'SecurePass123!'
  }
)
print(response.json())
```

---

## Best Practices

1. **Always use HTTPS** in production
2. **Never expose tokens** in URL or logs
3. **Include CORS headers** when needed
4. **Validate input** on both client and server
5. **Handle rate limits** with exponential backoff
6. **Implement timeout** for requests
7. **Log sensitive** operations for audit trail
8. **Rotate secrets** regularly

---

## Changelog

### Version 1.0.0 (2024)
- Initial API release
- User registration and login
- Profile management
- Account deletion

---

## Support

For API issues or questions:
- Check [README.md](README.md)
- See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- Open an issue on GitHub
