# COMPLETE TESTING CHECKLIST - ASSESSMENT SYSTEM

## **TESTING OVERVIEW:**
This checklist ensures every component of the assessment system is working correctly:
- Social Worker assessment submission
- Manager assessment review and decision
- PDF generation and storage
- Database data integrity
- Communication flow

---

## **PHASE 1: BACKEND SETUP VERIFICATION**

### **1.1 Schema Installation**
- [ ] Copy `assessment-schema.js` to backend models folder
- [ ] Add schema import to main server file:
  ```javascript
  const { ComprehensiveAssessment } = require('./models/assessment-schema');
  ```
- [ ] Restart backend server
- [ ] Check server logs for schema loading success

### **1.2 Endpoint Installation**
- [ ] Copy `updated-manager-endpoints.js` to backend routes folder
- [ ] Add routes to main server file:
  ```javascript
  const assessmentRoutes = require('./routes/updated-manager-endpoints');
  app.use(assessmentRoutes);
  ```
- [ ] Restart backend server
- [ ] Test endpoint availability

### **1.3 Database Connection**
- [ ] Verify MongoDB connection is active
- [ ] Check if `comprehensiveAssessments` collection is created
- [ ] Test basic database operations

---

## **PHASE 2: BACKEND API TESTING**

### **2.1 Create Assessment Endpoint**
```bash
# Test creating comprehensive assessment
POST http://localhost:3000/marefiya/api/manager/createAssessment
Content-Type: application/json

{
  "assessmentId": "TEST_1234567890",
  "adoptiveParentId": "60d5f3f7b3d9e8a3b8c7d6e5",
  "staffId": "staff123",
  "staffName": "Test Social Worker",
  "assessmentType": "Comprehensive_Assessment",
  "sections": [
    {
      "sectionName": "Psychological wellbeing",
      "sectionOrder": 2,
      "questions": [
        {
          "questionId": "pw2",
          "questionText": "How do you cope with emotional challenges?",
          "answer": "YES",
          "details": "jkij"
        }
      ],
      "completed": false,
      "score": 0
    }
  ]
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Comprehensive assessment created successfully",
  "data": {
    "assessmentId": "TEST_1234567890",
    "sections": [...],
    "status": "in_progress"
  }
}
```

### **2.2 Update Question Answer Endpoint**
```bash
# Test updating question answer
PUT http://localhost:3000/marefiya/api/manager/updateQuestionAnswer/TEST_1234567890
Content-Type: application/json

{
  "sectionName": "Psychological wellbeing",
  "questionId": "pw2",
  "questionText": "How do you cope with emotional challenges?",
  "answer": "YES",
  "details": "jkij"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Question answer updated successfully",
  "data": {
    "sections": [{
      "questions": [{
        "questionId": "pw2",
        "answer": "YES",
        "details": "jkij"
      }]
    }]
  }
}
```

### **2.3 Complete Section Endpoint**
```bash
# Test completing section
PUT http://localhost:3000/marefiya/api/manager/completeSection/TEST_1234567890
Content-Type: application/json

{
  "sectionName": "Psychological wellbeing"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Section completed successfully",
  "data": {
    "completionProgress": {
      "completedSections": 1,
      "percentage": 14
    }
  }
}
```

### **2.4 Submit Assessment Endpoint**
```bash
# Test submitting assessment to manager
POST http://localhost:3000/marefiya/api/manager/submitAssessment
Content-Type: application/json

{
  "assessmentId": "TEST_1234567890",
  "action": "approve",
  "comments": "Assessment completed successfully"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Assessment submitted to manager successfully",
  "data": {
    "status": "submitted",
    "pdfs": [{
      "filename": "assessment_TEST_1234567890_1641234567890.html",
      "generatedBy": "social_worker"
    }]
  }
}
```

### **2.5 Get Assessments Endpoint**
```bash
# Test retrieving assessments
GET http://localhost:3000/marefiya/api/manager/getComprehensiveAssessments
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Comprehensive assessments retrieved successfully",
  "data": [{
    "assessmentId": "TEST_1234567890",
    "sections": [...],
    "pdfs": [...],
    "socialWorkerDecision": {
      "action": "approve",
      "decisionAt": "2026-04-22T20:15:00Z"
    }
  }]
}
```

---

## **PHASE 3: DATABASE VERIFICATION**

### **3.1 Check Assessment Data**
```javascript
// In MongoDB shell
db.comprehensiveAssessments.find().pretty()

// Verify specific assessment
db.comprehensiveAssessments.findOne({assessmentId: "TEST_1234567890"})

// Check sections contain all questions and answers
db.comprehensiveAssessments.findOne(
  {assessmentId: "TEST_1234567890"},
  {sections: 1, assessmentId: 1}
)
```

**Expected Results:**
- Assessment document exists with correct structure
- All sections contain questions array
- "jkij" answer is preserved in details field
- Completion progress is calculated correctly

### **3.2 Check PDF Storage**
```javascript
// Check if PDFs are stored
db.comprehensiveAssessments.findOne(
  {assessmentId: "TEST_1234567890"},
  {pdfs: 1}
)

// Verify PDF content
db.comprehensiveAssessments.findOne(
  {assessmentId: "TEST_1234567890"},
  {"pdfs.content": 1}
)
```

**Expected Results:**
- PDFs array exists with at least one entry
- PDF content contains HTML with all assessment data
- PDF metadata (filename, size, generatedBy) is correct

### **3.3 Check Communication Log**
```javascript
// Check communication log
db.comprehensiveAssessments.findOne(
  {assessmentId: "TEST_1234567890"},
  {communicationLog: 1}
)
```

**Expected Results:**
- Communication log contains submission entry
- Message from "social_worker" to "manager"
- Correct timestamp and message type

---

## **PHASE 4: FRONTEND TESTING**

### **4.1 Social Worker Assessment**
1. **Navigate to assessment page**
2. **Select a case**
3. **Create assessment**
4. **Answer questions in all 7 sections**
5. **Verify "jkij" answer is saved in Psychological wellbeing section**
6. **Complete all sections**
7. **Click "Approve and Send to Manager"**
8. **Verify success message appears**
9. **Check if redirected to manager page**

**Expected Results:**
- All questions can be answered
- Progress bar updates correctly
- "jkij" answer is preserved
- Submission completes successfully
- PDF is generated automatically

### **4.2 Manager Assessment**
1. **Navigate to Manager Assessment page**
2. **Select submitted assessment**
3. **View all 7 sections with questions and answers**
4. **Verify "jkij" answer is visible**
5. **Click "Generate PDF"**
6. **Make manager decision (Approve/Deny)**
7. **Add manager comments**
8. **Submit decision**
9. **Verify decision is saved**

**Expected Results:**
- All assessment data is displayed correctly
- PDF generation works
- Manager decision is recorded
- Comments are saved

---

## **PHASE 5: PDF TESTING**

### **5.1 PDF Generation**
1. **Generate PDF from social worker submission**
2. **Verify PDF contains all 7 sections**
3. **Check if "jkij" answer appears in PDF**
4. **Verify PDF formatting and styling**
5. **Test PDF download functionality**

### **5.2 PDF Storage**
1. **Check if PDF is stored in database**
2. **Verify PDF content is complete**
3. **Check PDF metadata**
4. **Test PDF retrieval**

---

## **PHASE 6: END-TO-END WORKFLOW TESTING**

### **6.1 Complete Workflow**
1. **Social Worker completes assessment**
2. **Assessment submitted to manager**
3. **Manager reviews and makes decision**
4. **Decision sent to IT department**
5. **Verify complete audit trail**

### **6.2 Data Integrity**
1. **Verify "jkij" answer persists through entire workflow**
2. **Check all 7 sections data integrity**
3. **Verify PDF content matches assessment data**
4. **Test communication log completeness**

---

## **PHASE 7: ERROR HANDLING TESTING**

### **7.1 Network Errors**
- [ ] Test with backend server offline
- [ ] Test with database connection issues
- [ ] Test with invalid endpoints
- [ ] Verify error messages are user-friendly

### **7.2 Data Validation**
- [ ] Test with missing required fields
- [ ] Test with invalid data types
- [ ] Test with duplicate assessment IDs
- [ ] Verify validation error messages

---

## **PHASE 8: PERFORMANCE TESTING**

### **8.1 Load Testing**
- [ ] Test with multiple concurrent users
- [ ] Test with large assessment data
- [ ] Test PDF generation performance
- [ ] Verify database query performance

### **8.2 Memory Usage**
- [ ] Monitor frontend memory usage
- [ ] Check backend memory consumption
- [ ] Test with large PDF content
- [ ] Verify no memory leaks

---

## **PHASE 9: BROWSER COMPATIBILITY**

### **9.1 Cross-Browser Testing**
- [ ] Chrome - Latest version
- [ ] Firefox - Latest version
- [ ] Safari - Latest version
- [ ] Edge - Latest version
- [ ] Mobile browsers

### **9.2 Responsive Design**
- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Verify all UI elements are accessible

---

## **PHASE 10: SECURITY TESTING**

### **10.1 Input Validation**
- [ ] Test SQL injection prevention
- [ ] Test XSS prevention
- [ ] Test CSRF protection
- [ ] Verify data sanitization

### **10.2 Authorization**
- [ ] Test unauthorized access prevention
- [ ] Verify role-based access control
- [ ] Test session management
- [ ] Check data privacy

---

## **SUCCESS CRITERIA:**

### **Must Pass:**
- [ ] All 7 assessment sections work correctly
- [ ] "jkij" answer is preserved throughout workflow
- [ ] PDF generation and storage works
- [ ] Complete social worker to manager communication
- [ ] Database stores all data correctly
- [ ] No data loss during workflow
- [ ] Error handling works properly

### **Should Pass:**
- [ ] Performance is acceptable
- [ ] Browser compatibility is good
- [ ] Security measures are effective
- [ ] User experience is smooth

### **Could Pass:**
- [ ] Advanced features work
- [ ] Mobile experience is good
- [ ] Advanced error recovery

---

## **TROUBLESHOOTING GUIDE:**

### **Common Issues:**

**Issue: Assessment not created**
- Check backend server is running
- Verify database connection
- Check endpoint URL
- Verify request format

**Issue: "jkij" answer not saved**
- Check question answer update endpoint
- Verify database schema
- Check frontend form submission
- Verify data persistence

**Issue: PDF not generated**
- Check PDF generation function
- Verify PDF content format
- Check PDF storage endpoint
- Verify database PDF storage

**Issue: Manager cannot see assessment**
- Check assessment submission
- Verify manager endpoint
- Check database retrieval
- Verify frontend display

---

## **FINAL VERIFICATION:**

### **Complete Test Results:**
- **Backend Tests:** [ ] All passing
- **Database Tests:** [ ] All passing  
- **Frontend Tests:** [ ] All passing
- **PDF Tests:** [ ] All passing
- **Workflow Tests:** [ ] All passing
- **Performance Tests:** [ ] All passing
- **Security Tests:** [ ] All passing

### **Ready for Production:**
- [ ] All critical tests pass
- [ ] No major issues found
- [ ] Performance is acceptable
- [ ] Security measures are in place
- [ ] Documentation is complete

**The assessment system is ready for production use when all tests pass!**
