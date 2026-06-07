# Steno Platform - Feature Documentation

## 1. Payment & QR Scanning

### QR Code Payment Flow
1. Student scans QR code using phone camera
2. QR redirects to payment gateway
3. Payment processed through Razorpay/UPI
4. WhatsApp notification sent to student
5. Student access granted to course/batch

### Access Types
- **Single Batch**: Access to one batch of a course
- **Multiple Batches**: Access to all batches of a course
- **Full Course**: Access to entire course with all materials

## 2. Course Management

### Course Structure
- Course Name & Description
- Multiple Batches (Morning, Evening, Night, etc.)
- Multiple Slots/Sections:
  - Live Daily Dictations
  - Practice Exercises
  - Test Series
  - Reference Materials

### Admin Features
- Create/Edit/Delete courses
- Manage batches
- Upload audio files
- View student progress
- Generate reports

## 3. Dictation Module

### Dictation Exercise Flow
1. Student selects course and dictation
2. Audio plays (teacher's dictation)
3. Student transcribes within time limit
4. System auto-submits after time expires
5. Results calculated automatically

### Performance Metrics
- **Total Words**: Total words transcribed by student
- **Correct Words**: Words matching original dictation
- **Wrong Words**: Incorrect or missing words
- **Accuracy %**: (Correct Words / Total Words) × 100
- **Speed (WPM)**: Words per minute

## 4. Student Dashboard

### Features
- Active courses/batches
- Upcoming dictations
- Recent results
- Progress chart
- Performance statistics
- Study materials

## 5. Admin Panel

### Dashboard
- Total students
- Revenue tracking
- Course performance
- Student analytics

### Course Management
- CRUD operations
- Batch management
- Audio file management
- Student enrollment

### Analytics
- Student performance reports
- Course popularity
- Payment tracking
- Completion rates
