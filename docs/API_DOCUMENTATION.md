# Steno Platform API Documentation

## Authentication Endpoints

### POST /api/auth/register
Register a new user
**Request:**
```json
{
  "email": "student@example.com",
  "password": "password123",
  "name": "Student Name",
  "role": "student"
}
```

### POST /api/auth/login
Login user
**Request:**
```json
{
  "email": "student@example.com",
  "password": "password123"
}
```

## Course Endpoints

### GET /api/courses
Get all available courses

### POST /api/courses (Admin Only)
Create a new course
**Request:**
```json
{
  "name": "Basic Stenography",
  "description": "Learn basic shorthand techniques",
  "batches": ["Morning", "Evening"],
  "price": 5000,
  "slots": ["Live Daily Dictations", "Practice Exercises"]
}
```

## Payment Endpoints

### POST /api/payments/create-order
Create a Razorpay payment order
**Request:**
```json
{
  "courseId": "course_id_here",
  "batch": "Morning",
  "amount": 5000
}
```

### POST /api/payments/verify
Verify payment completion
**Request:**
```json
{
  "razorpay_order_id": "order_id",
  "razorpay_payment_id": "payment_id",
  "razorpay_signature": "signature"
}
```

## Dictation Endpoints

### POST /api/dictations/upload-audio (Admin)
Upload audio for dictation exercise
**Request:** multipart/form-data
```
file: audio.mp3
courseId: course_id_here
batchId: batch_id_here
```

## Results Endpoints

### POST /api/results/submit
Submit transcription and get results
**Request:**
```json
{
  "dictationId": "dictation_id_here",
  "transcription": "user's typed text here",
  "timeTaken": 240
}
```
**Response:**
```json
{
  "totalWords": 150,
  "correctWords": 135,
  "wrongWords": 15,
  "accuracy": "90.00%",
  "feedback": "Great job!"
}
```
