# SchoolERP Systems: Technical Architecture & Design Document (TDD)

This document provides a detailed, comprehensive analysis of the system architecture, database schema, transactional workflows, and API controller mappings within the `SchoolERP.API` project repository. 

---

## 1. Architectural Design & System Patterns

The SchoolERP system is built using a clean, modern **3-Tier Architecture** that isolates the user interface, business/data services, and the database storage layer. It is designed to run in a high-concurrency, multi-tenant enterprise environment.

```mermaid
graph TD
    classDef client fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef api fill:#efebe9,stroke:#5d4037,stroke-width:2px;
    classDef db fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;

    subgraph ClientView["Client Presentation Tier (MVC)"]
        MVC["ASP.NET Core MVC (Razor Views)"]:::client
        JS["Client Scripts (jQuery / Vanilla JS / AJAX)"]:::client
    end

    subgraph ApiService["Application & API Tier"]
        API["ASP.NET Core Web API Controllers"]:::api
        JWT["JWT Auth & Custom Authorization Filters"]:::api
        SVC["Application Services (Dapper Micro-ORM)"]:::api
    end

    subgraph DatabaseTier["Data Management Tier"]
        SQL["MS SQL Server Database"]:::db
        SP["Stored Procedures (Transactional SPs)"]:::db
        TBL["Database Schema Tables & Audits"]:::db
    end

    JS -->|AJAX JSON Requests| API
    MVC -->|Http Endpoint Calls| JWT
    JWT -->|Authorized context| API
    API -->|Service Method Invocation| SVC
    SVC -->|Dapper Parameters Mapping| SP
    SP -->|T-SQL Execution| TBL
```

### 1.1 Technology Stack & Utilities
* **Frontend**: ASP.NET Core MVC (Razor Engine), CSS3 (Vanilla & custom components), Vanilla Javascript & jQuery for asynchronous AJAX requests.
* **Backend Framework**: ASP.NET Core 9.0 Web API.
* **ORM / Database Access**: **Dapper Micro-ORM** combined with **ADO.NET (`Microsoft.Data.SqlClient`)** for high-performance, lightweight database mapping.
* **Database**: **Microsoft SQL Server** implementing ANSI-compliant relational tables, triggers, custom user types, and transactional stored procedures.
* **Security & Authentication**:
  * **JWT (JSON Web Tokens)**: Decoded at middleware level to fetch user identifiers, type metadata, and role configurations. Supports both `Bearer` headers for API calls and cookie-based extraction for Razor Page rendering.
  * **AES Cryptographic Encryption**: Encrypts sensitive fields (e.g., configurations, secrets) using the standard `AES` symmetric algorithm through `EncryptionHelper`.
  * **Secure Passwords**: Passwords are secure. Instead of storing plain text, the system generates a cryptographically secure 16-byte random salt (`CRYPT_GEN_RANDOM(16)`) and hashes the plain text password combined with this salt using **SHA-512** (via `HASHBYTES('SHA2_512', ...)`). The resulting hash and salt are saved in Base64 encoding.

### 1.2 Multi-Tenancy & Session Isolation
The application operates on a shared-database, shared-schema multi-tenancy model. Every transactional table, configuration table, and master table includes:
1. **`CompanyID`**: Serves as the Tenant Identifier, separating data between different schools/organizations.
2. **`SessionID`**: Tracks academic terms (e.g., 2025-26, 2026-27), ensuring data from different terms remains separated.

All queries executed inside stored procedures filter by `@CompanyID` and `@SessionID` parameters retrieved from the authenticated user claims, preventing cross-tenant data leaks.

### 1.3 Custom Dynamic Fields (Extensible Schema)
To accommodate various fields without modifying the physical SQL Server table structures, the system implements a key-value dynamic field mapping mechanism using:
- **`tbl_Mst_Fields`**: Stores field metadata (e.g., name, input type, validations, module like Student/HR).
- **`tbl_Student_CustomFieldValues`**: Maps a specific student ID to a field ID and holds the corresponding value.
- **`TYPE_STUDENTCUSTOMFIELDS`**: A Table-Valued Parameter (TVP) used to pass custom fields in bulk from C# to SQL stored procedures.

---

## 2. Core System Domain Modules

The application is structured into 12 functional modules:

| Module Name | Description | Key Core Entities |
| :--- | :--- | :--- |
| **User Management** | Manages credentials, roles, menu rights, and permissions. | `TBL_MST_USERS`, `TBL_MST_ROLES`, `tbl_map_role_permissions` |
| **Student Information** | Handles admission, category, houses, and student details. | `TBL_MST_STUDENTS`, `TBL_STUDENT_ADDRESS`, `tbl_Student_Category` |
| **Academics & Classes** | Manages classes, sections, subject groups, and timetables. | `TBL_MST_CLASSES`, `TBL_MST_SECTIONS`, `TBL_MST_SUBJECTS` |
| **Human Resources** | Coordinates staff registration, attendance, leaves, and payroll. | `tbl_Staff_Personal_Details`, `tbl_Staff_Leaves` |
| **Attendance** | Monitors daily check-in/out for both students and staff. | `tbl_Student_Attendance`, `tbl_Staff_Attendance` |
| **Library Management** | Tracks book registry, member logs, and issue/return logs. | `tbl_Library_Books`, `tbl_Library_Members`, `tbl_Library_IssueReturn` |
| **Transport System** | Defines vehicle routing, pickup points, and driver assignments. | `tbl_Transport_Routes`, `tbl_Transport_Vehicles`, `tbl_Transport_RoutePickupPoints` |
| **Hostel Management** | Coordinates hostels, room classifications, and room assignments. | `tbl_Hostel`, `tbl_Hostel_Rooms`, `tbl_Hostel_RoomAllocation` |
| **Front Office** | Manages inquiries, visitor books, call logs, complaints, and mail. | `TBL_FO_ADMISSION_INQUIRY`, `tbl_FO_VisitorBook`, `tbl_FO_Complaint` |
| **Finance & Accounts** | Tracks incomes, operational expenses, and payments. | `tbl_Account_Head`, `tbl_Account_Entry`, `tbl_Payment_Method` |
| **Download Center** | Provides assignments, syllabi, shared links, and video tutorials. | `tbl_Download_Contents`, `tbl_Download_SharedLinks` |
| **Alumni Module** | Maintains records of past students and events. | `tbl_Alumni_Events`, `tbl_Alumni_RSVP` |

---

## 3. Database Schema Blueprint & Data Dictionary

Below are the primary database tables, their data types, constraints, and operational descriptions:

### 3.1 Module: User Management & Authentication

#### Table: `TBL_MST_USERS`
Stores user profile credentials and security lock indicators.
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `USERID` | `INT` | `PK, IDENTITY` | Primary key identifier for the user. |
| `USERNAME` | `NVARCHAR(100)` | `NOT NULL, UNIQUE` | Unique login username. |
| `FULLNAME` | `NVARCHAR(150)` | `NOT NULL` | Full display name of the user. |
| `PASSWORDHASH`| `NVARCHAR(MAX)` | `NOT NULL` | Base64-encoded SHA-512 salted password hash. |
| `PASSWORDSALT`| `NVARCHAR(MAX)` | `NOT NULL` | Base64-encoded 16-byte random salt. |
| `USERTYPEID` | `INT` | `FK` | Foreign key referencing `TBL_MST_USER_TYPES`. |
| `COMPANYID` | `INT` | `NOT NULL` | Tenant ID referencing the company. |
| `ISACTIVE` | `BIT` | `DEFAULT 1` | User active status (1 = Active, 0 = Disabled). |
| `ISLOCKED` | `BIT` | `DEFAULT 0` | Locked status due to excessive failed attempts. |
| `FAILEDATTEMPTS`| `INT` | `DEFAULT 0` | Count of consecutive login failures. |
| `LASTLOGINON` | `DATETIME` | `NULL` | Timestamp of the last successful login. |

#### Table: `TBL_MST_USER_TYPES`
Defines core roles in the system (e.g., SuperAdmin, Admin, Teacher, Student, Parent, Staff).
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `USERTYPEID` | `INT` | `PK, IDENTITY` | Primary key identifier. |
| `TYPENAME` | `NVARCHAR(50)` | `NOT NULL` | Name of the user type. |
| `ISACTIVE` | `BIT` | `DEFAULT 1` | Status of the user type. |

#### Table: `TBL_MST_ROLES`
Manages logical roles that group permissions together.
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `ROLEID` | `INT` | `PK, IDENTITY` | Primary key identifier. |
| `ROLENAME` | `NVARCHAR(100)` | `NOT NULL` | Display name of the role. |
| `COMPANYID` | `INT` | `NOT NULL` | Tenant company identifier. |
| `ISACTIVE` | `BIT` | `DEFAULT 1` | Role active status. |
| `ISDELETE` | `BIT` | `DEFAULT 0` | Soft delete flag. |

#### Table: `tbl_map_role_permissions`
Maps roles to menu items and defines granular permissions.
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `RolePermissionID` | `INT` | `PK, IDENTITY` | Primary key. |
| `RoleID` | `INT` | `FK` | References `TBL_MST_ROLES`. |
| `MenuID` | `INT` | `NOT NULL` | References the system menu index. |
| `PermissionID` | `INT` | `NOT NULL` | References specific action (e.g., View, Add, Edit, Delete). |
| `IsActive` | `BIT` | `DEFAULT 1` | Mapping status. |
| `IsDelete` | `BIT` | `DEFAULT 0` | Soft delete flag. |

---

### 3.2 Module: Student Information

#### Table: `TBL_MST_STUDENTS`
The primary table containing student profiles, parent details, and status logs.
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `STUDENTID` | `INT` | `PK, IDENTITY` | Unique identifier. |
| `COMPANYID` | `INT` | `NOT NULL` | Tenant company identifier. |
| `SESSIONID` | `INT` | `NOT NULL` | Academic session identifier. |
| `STUDENTUSERID`| `INT` | `FK, NULL` | References `TBL_MST_USERS` (Student credential). |
| `PARENTUSERID` | `INT` | `FK, NULL` | References `TBL_MST_USERS` (Parent credential). |
| `ROLLNO` | `NVARCHAR(50)` | `NULL` | Student roll number. |
| `ADMISSIONNO` | `NVARCHAR(50)` | `NOT NULL` | Unique admission registration number. |
| `ADMISSIONDATE`| `DATETIME` | `NOT NULL` | Date when the student was admitted. |
| `CLASSID` | `INT` | `FK, NOT NULL` | Main class reference. |
| `SECTIONID` | `INT` | `FK, NOT NULL` | Main section reference. |
| `FIRSTNAME` | `NVARCHAR(100)` | `NOT NULL` | First name of the student. |
| `LASTNAME` | `NVARCHAR(100)` | `NULL` | Last name of the student. |
| `GENDER` | `NVARCHAR(10)` | `NULL` | Gender (Male / Female / Other). |
| `DOB` | `DATETIME` | `NULL` | Date of birth. |
| `CATEGORYID` | `INT` | `FK, NULL` | Student category reference. |
| `RELIGION` | `NVARCHAR(50)` | `NULL` | Religion. |
| `CASTE` | `NVARCHAR(50)` | `NULL` | Caste. |
| `MOBILENO` | `NVARCHAR(20)` | `NULL` | Student contact number. |
| `EMAIL` | `NVARCHAR(100)` | `NULL` | Student email address. |
| `BLOODGROUP` | `NVARCHAR(10)` | `NULL` | Blood group classification. |
| `HOUSEID` | `INT` | `FK, NULL` | Student house reference (e.g., Blue House). |
| `STUDENTPHOTO` | `VARBINARY(MAX)` | `NULL` | Raw binary data of the student photo. |
| `FATHERNAME` | `NVARCHAR(200)` | `NULL` | Father's full name. |
| `FATHERPHONE` | `NVARCHAR(20)` | `NULL` | Father's contact number. |
| `MOTHERNAME` | `NVARCHAR(200)` | `NULL` | Mother's full name. |
| `GUARDIANNAME` | `NVARCHAR(200)` | `NULL` | Guardian's full name. |
| `ISACTIVE` | `BIT` | `DEFAULT 1` | Student active status (1 = Active, 0 = Inactive). |
| `ISDELETE` | `BIT` | `DEFAULT 0` | Soft delete flag. |

#### Table: `TBL_STUDENT_ADDRESS`
Stores address details for students.
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `ADDRESSID` | `INT` | `PK, IDENTITY` | Primary key identifier. |
| `STUDENTID` | `INT` | `FK, NOT NULL` | References `TBL_MST_STUDENTS`. |
| `ADDRESSTYPE` | `NVARCHAR(20)` | `NOT NULL` | Type of address ('Current' or 'Permanent'). |
| `ADDRESSDETAILS`| `NVARCHAR(MAX)` | `NOT NULL` | Full text address. |
| `COMPANYID` | `INT` | `NOT NULL` | Tenant company identifier. |
| `SESSIONID` | `INT` | `NOT NULL` | Academic session identifier. |

---

### 3.3 Module: Library Management

#### Table: `tbl_Library_Books`
Manages the library inventory of books.
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `BookID` | `INT` | `PK, IDENTITY` | Primary key identifier. |
| `BookTitle` | `NVARCHAR(200)` | `NOT NULL` | Title of the book. |
| `BookNo` | `NVARCHAR(50)` | `NULL` | Shelf barcode number. |
| `ISBNNo` | `NVARCHAR(50)` | `NULL` | Standard ISBN code. |
| `Publisher` | `NVARCHAR(200)` | `NULL` | Publishing company name. |
| `Author` | `NVARCHAR(200)` | `NULL` | Writer of the book. |
| `RackNo` | `NVARCHAR(50)` | `NULL` | Warehouse rack number. |
| `TotalQty` | `INT` | `DEFAULT 0` | Total registered copy count. |
| `AvailableQty` | `INT` | `DEFAULT 0` | Current available copy count. |
| `BookPrice` | `DECIMAL(18,2)` | `NULL` | Cost price per book. |
| `CompanyID` | `INT` | `NOT NULL` | Tenant company identifier. |
| `IsActive` | `BIT` | `DEFAULT 1` | Active status. |
| `IsDelete` | `BIT` | `DEFAULT 0` | Soft delete flag. |

#### Table: `tbl_Library_Members`
Registers student and staff members in the library.
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `LibraryMemberID`| `INT` | `PK, IDENTITY` | Primary key identifier. |
| `MemberType` | `NVARCHAR(20)` | `NOT NULL` | Member type ('Student' or 'Staff'). |
| `StudentID` | `INT` | `FK, NULL` | References `TBL_MST_STUDENTS` if type is student. |
| `StaffID` | `INT` | `FK, NULL` | References staff table if type is staff. |
| `LibraryCardNo` | `NVARCHAR(50)` | `NULL` | Unique library access card number. |
| `CompanyID` | `INT` | `NOT NULL` | Tenant company identifier. |
| `IsActive` | `BIT` | `DEFAULT 1` | Membership status. |
| `IsDelete` | `BIT` | `DEFAULT 0` | Soft delete flag. |

---

## 4. Entity Relationship (ER) Diagram

The diagram below details the core relationships in the database, illustrating key foreign keys, multi-tenant attributes, and card mapping models:

```mermaid
erDiagram
    %% Auth Tables
    TBL_MST_USER_TYPES ||--o{ TBL_MST_USERS : "classifies"
    TBL_MST_USERS ||--o{ TBL_MAP_USER_ROLE : "assigns"
    TBL_MST_ROLES ||--o{ TBL_MAP_USER_ROLE : "resolves"
    TBL_MST_ROLES ||--o{ tbl_map_role_permissions : "grants"
    TBL_MST_USERS ||--o{ tbl_map_user_permissions : "overrides"

    %% Student Information
    TBL_MST_STUDENTS }|--|| TBL_MST_USERS : "authenticates student"
    TBL_MST_STUDENTS }|--|| TBL_MST_USERS : "authenticates parent"
    TBL_MST_STUDENTS ||--o{ TBL_STUDENT_ADDRESS : "resides"
    TBL_MST_STUDENTS ||--o{ TBL_STUDENT_TRANSPORTMAPPING : "travels"
    TBL_MST_STUDENTS ||--o{ TBL_STUDENT_HOSTELMAPPING : "stays"
    TBL_MST_STUDENTS ||--o{ TBL_STUDENT_CUSTOMFIELDVALUES : "attributes"
    TBL_MST_STUDENTS ||--o{ tbl_Student_MultiClasses : "enrolled secondary"
    
    %% Academics
    TBL_MST_CLASSES ||--o{ TBL_MST_STUDENTS : "enrolled primary"
    TBL_MST_SECTIONS ||--o{ TBL_MST_STUDENTS : "allocated primary"
    TBL_MST_CLASSES ||--o{ tbl_Student_MultiClasses : "associated"
    TBL_MST_SECTIONS ||--o{ tbl_Student_MultiClasses : "associated"
    TBL_MST_CLASSES ||--o{ tbl_Class_Teacher : "managed by"
    tbl_Staff_Personal_Details ||--o{ tbl_Class_Teacher : "teaches"
    
    %% Library
    TBL_MST_STUDENTS ||--o{ tbl_Library_Members : "registers Student"
    tbl_Staff_Personal_Details ||--o{ tbl_Library_Members : "registers Staff"
    tbl_Library_Members ||--o{ tbl_Library_IssueReturn : "borrows"
    tbl_Library_Books ||--o{ tbl_Library_IssueReturn : "lends"

    %% Transport
    tbl_Transport_Routes ||--o{ TBL_STUDENT_TRANSPORTMAPPING : "routed via"
    tbl_Transport_PickupPoints ||--o{ TBL_STUDENT_TRANSPORTMAPPING : "boards at"
    tbl_Transport_Routes ||--o{ tbl_Transport_RoutePickupPoints : "defines route cost"
    tbl_Transport_PickupPoints ||--o{ tbl_Transport_RoutePickupPoints : "defines stop cost"
    tbl_Transport_Vehicles ||--o{ tbl_Transport_VehicleAssign : "allocated to"
    tbl_Transport_Routes ||--o{ tbl_Transport_VehicleAssign : "assigns vehicle"

    %% Hostel
    tbl_Hostel ||--o{ TBL_STUDENT_HOSTELMAPPING : "housed in"
    tbl_Hostel_Rooms ||--o{ TBL_STUDENT_HOSTELMAPPING : "occupies room"
    tbl_Hostel ||--o{ tbl_Hostel_Rooms : "contains rooms"
    tbl_Hostel_RoomTypes ||--o{ tbl_Hostel_Rooms : "classifies room"

    %% Financial / Accounts
    tbl_Account_Head ||--o{ tbl_Account_Entry : "categorizes ledger"
    tbl_Payment_Method ||--o{ tbl_Account_Entry : "settles transaction"

    TBL_MST_USERS {
        int USERID PK
        string USERNAME UK
        string PASSWORDHASH
        int USERTYPEID FK
        int COMPANYID
    }
    TBL_MST_STUDENTS {
        int STUDENTID PK
        string ADMISSIONNO UK
        int CLASSID FK
        int SECTIONID FK
        int STUDENTUSERID FK
        int PARENTUSERID FK
        int COMPANYID
        int SESSIONID
    }
    tbl_Library_Members {
        int LibraryMemberID PK
        string MemberType
        int StudentID FK
        int StaffID FK
        string LibraryCardNo
        int CompanyID
    }
    tbl_Library_Books {
        int BookID PK
        string BookTitle
        int TotalQty
        int AvailableQty
        int CompanyID
    }
    tbl_Library_IssueReturn {
        int IssueReturnID PK
        int LibraryMemberID FK
        int BookID FK
        datetime IssueDate
        datetime DueDate
        datetime ReturnDate
        decimal FineAmount
    }
```

---

## 5. Core System Business Workflows

### 5.1 Student Admission Workflow
The student admission process runs as a single database transaction. If any mapping setup (such as address, hostel, or transport) fails, the entire process is rolled back to prevent orphaned records.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as System Registrar
    participant API as StudentInformationApiController
    participant SVC as StudentInformationService
    participant DB as SQL Server (SP_STUDENT_ADMISSION_UPSERT)

    Admin->>API: Submits student details & mappings
    Note over Admin,API: Includes Address, Transport, Hostel & Custom Fields
    API->>SVC: Invokes UpsertStudentAdmission(req)
    SVC->>DB: Executes SP_STUDENT_ADMISSION_UPSERT with parameters
    
    rect rgb(240, 248, 255)
        Note over DB: Database Transaction Started
        DB->>DB: Check & Generate STUDENTUSERID (TBL_MST_USERS)
        DB->>DB: Check & Generate PARENTUSERID (TBL_MST_USERS)
        DB->>DB: Assign default Roles & Copy default permissions
        DB->>DB: Insert student record into TBL_MST_STUDENTS
        DB->>DB: Insert change log into TBL_MST_STUDENTS_HISTORY
        DB->>DB: Delete old and Insert new Address, Transport & Hostel mappings
        DB->>DB: Insert dynamic field data (TBL_STUDENT_CUSTOMFIELDVALUES)
        Note over DB: Commit Transaction (if successful)
    end
    
    DB-->>SVC: Returns StudentID and Success message
    SVC-->>API: Returns success response
    API-->>Admin: Displays Admission Confirmation & Login Credentials
```

### 5.2 Front Office Visitor & Inquiry Workflow
This workflow coordinates prospective student inquiries, visitor registrations, and tracks their conversion status.

```mermaid
flowchart TD
    classDef start fill:#d1c4e9,stroke:#512da8,stroke-width:2px;
    classDef process fill:#ffe0b2,stroke:#f57c00,stroke-width:2px;
    classDef decision fill:#ffcdd2,stroke:#d32f2f,stroke-width:2px;
    classDef success fill:#c8e6c9,stroke:#388e3c,stroke-width:2px;

    Start([Inquiry or Visitor Arrives]):::start --> Decision1{Inquiry or Visitor?};:::decision
    
    %% Visitor Path
    Decision1 -->|Visitor Log| LogVisitor[Register visitor details in sp_FO_VisitorBook_Upsert]::process
    LogVisitor --> AssignPurpose[Select purpose: tbl_FO_Purpose]::process
    AssignPurpose --> CheckOut[Record visitor check-out time]::success
    
    %% Inquiry Path
    Decision1 -->|Inquiry Form| LogInquiry[Log lead details in SP_FO_ADMISSION_INQUIRY_UPSERT]::process
    LogInquiry --> SelectSource[Select reference: tbl_FO_Source]::process
    SelectSource --> FollowUp[Assign staff & schedule follow-up date]::process
    FollowUp --> LeadOutcome{Decision on lead};:::decision
    
    LeadOutcome -->|Converted| AdmissionProcess[Proceed to Student Admission SP]::success
    LeadOutcome -->|Lost / Archive| DisableLead[Mark inquiry as inactive]::success
```

### 5.3 Library Book Issue & Return Workflow
Monitors inventory levels (`TotalQty` and `AvailableQty`) when books are checked out or returned, applying fines if returned past the due date.

```mermaid
flowchart TD
    classDef start fill:#d1c4e9,stroke:#512da8,stroke-width:2px;
    classDef process fill:#ffe0b2,stroke:#f57c00,stroke-width:2px;
    classDef decision fill:#ffcdd2,stroke:#d32f2f,stroke-width:2px;
    classDef success fill:#c8e6c9,stroke:#388e3c,stroke-width:2px;

    Start([Member requests book]):::start --> CheckMember{Is Library Member valid?};:::decision
    
    %% Membership Validation
    CheckMember -->|No| RegMember[Register member in sp_Library_Member_CRUD]::process
    RegMember --> CheckMember
    
    CheckMember -->|Yes| CheckInventory{Is book available? AvailableQty > 0};:::decision
    
    %% Book Issue
    CheckInventory -->|No| OutOfStock[Display out-of-stock warning]::process
    CheckInventory -->|Yes| IssueBook[Record in sp_Library_IssueReturn_CRUD: Action = 'ISSUE']::process
    IssueBook --> DecQty[Decrement Book AvailableQty in tbl_Library_Books]::process
    DecQty --> ActiveRental[Book checked out with Due Date]::success
    
    %% Book Return
    ActiveRental --> ReturnEvent([Member returns book]) --> CheckDueDate{Is past Due Date?};:::decision
    CheckDueDate -->|Yes| CalcFine[Calculate fine amount & record return details]::process
    CheckDueDate -->|No| MarkReturned[Record return details with zero fine]::process
    CalcFine --> IncQty[Increment Book AvailableQty in tbl_Library_Books]::process
    MarkReturned --> IncQty
    IncQty --> TransactionDone([Book return completed]):::success
```

### 5.4 User Security & Authentication Workflow
Illustrates the token authentication process and claims check applied to incoming HTTP requests.

```mermaid
flowchart TD
    classDef start fill:#b3e5fc,stroke:#0288d1,stroke-width:2px;
    classDef process fill:#fff9c4,stroke:#fbc02d,stroke-width:2px;
    classDef decision fill:#ffcc80,stroke:#f57c00,stroke-width:2px;
    classDef success fill:#c8e6c9,stroke:#388e3c,stroke-width:2px;
    classDef fail fill:#ffcdd2,stroke:#d32f2f,stroke-width:2px;

    Req([Incoming API / MVC Request]):::start --> ExtractToken{Token present in Header or Cookie?};:::decision
    
    ExtractToken -->|No| IsAuthPage{Is route '/Auth/Login'?};:::decision
    IsAuthPage -->|Yes| AllowRoute[Allow anonymous access]::success
    IsAuthPage -->|No| RedirectLogin[Redirect to Auth/Login with 401 response]::fail
    
    ExtractToken -->|Yes| VerifyToken{Is JWT signature & expiration valid?};:::decision
    VerifyToken -->|No| ClearSession[Clear credentials & redirect to Login]::fail
    
    VerifyToken -->|Yes| ParseClaims[Extract UserID, CompanyID, SessionID & UserType]::process
    ParseClaims --> DynamicAuthFilter[Verify menu access rights in MenuPermissionAuthorizationFilter]::process
    DynamicAuthFilter --> HasAccess{Does user have permission?};:::decision
    
    HasAccess -->|No| Denied[Return Access Denied response]::fail
    HasAccess -->|Yes| RouteExecution[Execute controller action and return JSON/HTML]::success
```

---

## 6. API Controllers & Stored Procedure Mapping

Below is the API routing structure for the backend services, showing endpoints, parameters, and the underlying stored procedures they run:

### 6.1 Student Management API Routing (`api/StudentInformationApi`)
* **Service Class**: `StudentInformationService`

| HTTP Method | Route Endpoint | Request Parameter | Stored Procedure Executed | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `GetStudentAttendanceHistory/{id}/{yr}`| `studentId (Int), year (Int)`| `sp_Attendance_GetHistory` | Retrieves attendance history for a student. |
| `GET` | `GetAllDisableReasons` | None | `sp_Student_DisableReason_GetAll` | Lists reasons for disabling student profiles. |
| `POST` | `UpsertDisableReason` | `StudentDisableReasonUpsertRequest`| `sp_Student_DisableReason_Upsert` | Creates or updates a disable reason. |
| `POST` | `DeleteDisableReason` | `List<int> ids` | `sp_Student_DisableReason_Delete` | Removes selected disable reasons. |
| `GET` | `GetAllStudentHouses` | None | `sp_MST_StudentHouse_GetAll` | Retrieves all student houses. |
| `POST` | `UpsertStudentHouse` | `StudentHouseUpsertRequest` | `sp_MST_StudentHouse_Upsert` | Creates or updates a student house. |
| `POST` | `DeleteStudentHouse` | `List<int> ids` | `sp_MST_StudentHouse_Delete` | Removes student houses. |
| `GET` | `GetAllStudentCategories` | None | `sp_MST_StudentCategory_GetAll` | Retrieves all student categories. |
| `POST` | `UpsertStudentCategory` | `StudentCategoryUpsertRequest` | `sp_MST_StudentCategory_Upsert` | Creates or updates a student category. |
| `POST` | `DeleteStudentCategory` | `List<int> ids` | `sp_MST_StudentCategory_Delete` | Removes student categories. |
| `GET` | `GetStudentTimeline/{studentId}`| `studentId (Int)` | `sp_Student_Timeline_Get` | Retrieves timeline entries for a student. |
| `POST` | `UpsertTimeline` | `StudentTimelineUpsertRequest` | `sp_Student_Timeline_Upsert` | Creates or updates timeline records. |
| `POST` | `DeleteTimeline/{id}` | `id (Int)` | `sp_Student_Timeline_Delete` | Deletes timeline records. |
| `POST` | `ToggleStatus` | `StudentStatusToggleRequest` | `sp_Student_ToggleStatus` | Toggles student status (Active/Disabled). |
| `GET` | `GetByID/{id}` | `id (Int)` | `SP_STUDENT_DETAILS_GET` | Retrieves complete details for a student. |
| `POST` | `UpsertStudentAdmission` | `StudentAdmissionUpsertRequest` | `SP_STUDENT_ADMISSION_UPSERT` | Registers or updates a student admission. |
| `POST` | `BulkDelete` | `List<int> ids` | `sp_Student_BulkDelete` | Bulk deletes selected student records. |
| `POST` | `DeleteStudent/{id}` | `id (Int)` | `SP_STUDENT_DELETE` | Hard deletes a student record. |

---

### 6.2 Library Management API Routing (`api/LibraryApi`)
* **Service Class**: `LibraryService`

| HTTP Method | Route Endpoint | Request Parameter | Stored Procedure Executed | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `BookList` | `searchTerm (String)` | `sp_Library_Book_CRUD` | Lists books in the library. |
| `GET` | `GetBookByID/{id}` | `id (Int)` | `sp_Library_Book_CRUD` | Retrieves details for a specific book. |
| `POST` | `SaveBook` | `BookUpsertRequest` | `sp_Library_Book_CRUD` | Creates or updates book details. |
| `POST` | `DeleteBook/{id}` | `id (Int)` | `SP_LIBRARY_BOOK_DELETE` | Removes a book record. |
| `GET` | `MemberList` | `memberType (String)` | `sp_Library_Member_CRUD` | Lists registered library members. |
| `POST` | `SaveMember` | `LibraryMemberUpsertRequest` | `sp_Library_Member_CRUD` | Registers a new member in the library. |
| `POST` | `CancelMembership` | `CancelMembershipRequest` | `sp_Library_Member_CRUD` | Cancels a library membership. |
| `GET` | `GetIssueReturnHistory` | `memberType, studentId, staffId` | `sp_Library_IssueReturn_CRUD` | Retrieves book issue/return history. |
| `POST` | `IssueBook` | `IssueBookRequest` | `sp_Library_IssueReturn_CRUD` | Records a book issue. |
| `POST` | `ReturnBook` | `ReturnBookRequest` | `sp_Library_IssueReturn_CRUD` | Records a book return. |

---

### 6.3 Front Office API Routing (`api/FrontOfficeApi`)
* **Service Class**: `FrontOfficeService`

| HTTP Method | Route Endpoint | Request Parameter | Stored Procedure Executed | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `PurposeList` | None | `sp_FO_Purpose_GetAll` | Lists visitor purposes. |
| `POST` | `UpsertPurpose` | `MstFOPurposeUpsertRequest` | `sp_FO_Purpose_Upsert` | Creates or updates a visitor purpose. |
| `POST` | `DeletePurpose/{id}` | `id (Int)` | `sp_FO_Purpose_Delete` | Removes a visitor purpose. |
| `GET` | `ComplaintTypeList` | None | `sp_FO_ComplaintType_GetAll` | Lists complaint types. |
| `POST` | `UpsertComplaintType` | `MstFOComplaintTypeUpsertRequest` | `sp_FO_ComplaintType_Upsert` | Creates or updates a complaint type. |
| `POST` | `DeleteComplaintType/{id}`| `id (Int)` | `sp_FO_ComplaintType_Delete` | Removes a complaint type. |
| `GET` | `SourceList` | None | `sp_FO_Source_GetAll` | Lists lead sources. |
| `POST` | `UpsertSource` | `MstFOSourceUpsertRequest` | `sp_FO_Source_Upsert` | Creates or updates a lead source. |
| `POST` | `DeleteSource/{id}` | `id (Int)` | `sp_FO_Source_Delete` | Removes a lead source. |
| `GET` | `ReferenceList` | None | `sp_FO_Reference_GetAll` | Lists marketing references. |
| `POST` | `UpsertReference` | `MstFOReferenceUpsertRequest` | `sp_FO_Reference_Upsert` | Creates or updates a reference. |
| `POST` | `DeleteReference/{id}` | `id (Int)` | `sp_FO_Reference_Delete` | Removes a reference. |
| `GET` | `ComplaintList` | None | `sp_FO_Complaint_GetAll` | Lists complaints. |
| `POST` | `UpsertComplaint` | `FOComplaintUpsertRequest` | `sp_FO_Complaint_Upsert` | Creates or updates a complaint. |
| `POST` | `DeleteComplaint/{id}` | `id (Int)` | `sp_FO_Complaint_Delete` | Removes a complaint. |
| `GET` | `PhoneCallList` | None | `sp_FO_PhoneCallLog_GetAll` | Lists phone call logs. |
| `POST` | `UpsertPhoneCall` | `FOPhoneCallLogUpsertRequest` | `sp_FO_PhoneCallLog_Upsert` | Creates or updates a call log. |
| `POST` | `DeletePhoneCall/{id}` | `id (Int)` | `sp_FO_PhoneCallLog_Delete` | Removes a call log. |
| `GET` | `VisitorList` | None | `sp_FO_VisitorBook_GetAll` | Lists visitor logs. |
| `POST` | `UpsertVisitor` | `FOVisitorBookUpsertRequest` | `sp_FO_VisitorBook_Upsert` | Creates or updates a visitor log. |
| `POST` | `DeleteVisitor/{id}` | `id (Int)` | `sp_FO_VisitorBook_Delete` | Removes a visitor log. |
| `GET` | `InquiryList` | `classId, source, status` | `SP_FO_ADMISSION_INQUIRY_GETALL` | Lists admission inquiries. |
| `POST` | `UpsertInquiry` | `FOInquiryUpsertRequest` | `SP_FO_ADMISSION_INQUIRY_UPSERT` | Creates or updates an inquiry. |
| `POST` | `DeleteInquiry/{id}` | `id (Int)` | `SP_FO_ADMISSION_INQUIRY_DELETE` | Removes an inquiry. |

---

### 6.4 Human Resource API Routing (`api/HumanResourceApi`)
* **Service Class**: `HumanResourceService`

| HTTP Method | Route Endpoint | Request Parameter | Stored Procedure Executed | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `StaffList` | `searchTerm` | `sp_HR_Staff_GetAll` | Lists school staff members. |
| `GET` | `GetStaffByID/{id}` | `id (Int)` | `sp_HR_Staff_GetByID` | Retrieves details for a staff member. |
| `POST` | `SaveStaff` | `StaffPersonalUpsertRequest` | `sp_HR_Staff_Upsert` | Creates or updates a staff profile. |
| `POST` | `DeleteStaff/{id}` | `id (Int)` | `sp_HR_Staff_Delete` | Removes a staff member. |
| `GET` | `LeaveTypeList` | None | `sp_HR_LeaveType_GetAll` | Lists leave types. |
| `POST` | `SaveLeaveType` | `LeaveTypeUpsertRequest` | `sp_HR_LeaveType_Upsert` | Creates or updates a leave type. |
| `GET` | `StaffLeaveRequests` | `staffId, status` | `sp_HR_StaffLeave_GetAll` | Lists staff leave requests. |
| `POST` | `SubmitLeaveRequest` | `StaffLeaveRequestUpsert` | `sp_HR_StaffLeave_Upsert` | Submits a leave request. |
| `POST` | `UpdateLeaveStatus` | `LeaveStatusUpdateRequest` | `sp_HR_StaffLeave_SetStatus` | Approves or rejects a leave request. |
| `GET` | `DepartmentList` | None | `sp_HR_Department_GetAll` | Lists staff departments. |
| `POST` | `SaveDepartment` | `DepartmentUpsertRequest` | `sp_HR_Department_Upsert` | Creates or updates a department. |
| `GET` | `DesignationList` | None | `sp_HR_Designation_GetAll` | Lists staff designations. |
| `POST` | `SaveDesignation` | `DesignationUpsertRequest` | `sp_HR_Designation_Upsert` | Creates or updates a designation. |

---

### 6.5 Finance & Accounts API Routing (`api/AccountEntryApi`)
* **Service Class**: `AccountEntryService`

| HTTP Method | Route Endpoint | Request Parameter | Stored Procedure Executed | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `GetEntries` | `type (Income/Expense)` | `sp_Trn_AccountEntry_Search` | Lists income or expense entries. |
| `GET` | `GetEntryByID/{id}` | `id (Int)` | `sp_Trn_AccountEntry_GetByID` | Retrieves details for a specific entry. |
| `POST` | `SaveEntry` | `AccountEntryUpsertRequest` | `sp_Trn_AccountEntry_Upsert` | Creates or updates a finance entry. |
| `POST` | `DeleteEntry/{id}` | `id (Int)` | `sp_Trn_AccountEntry_Delete` | Removes a finance entry. |

---

## 7. Key Findings & Design Recommendations

Based on a detailed analysis of the SchoolERP.API codebase, here are the key findings and recommendations:

1. **Lightweight & High-Performance ORM**: Using Dapper with stored procedures provides fast query execution and reduces server overhead compared to heavy ORMs like EF Core.
2. **Robust Multi-Tenancy**: The data isolation model using `CompanyID` and `SessionID` is consistently applied across both data tables and stored procedures, ensuring secure multi-tenant data management.
3. **Database-Level Cryptography**: Offloading password hashing to SQL Server using `HASHBYTES('SHA2_512', ...)` ensures credential security. However, migrating password hashing to the application tier using libraries like BCrypt or Argon2id would reduce database CPU load and align with modern security standards.
4. **Reliable Transaction Controls**: The student admission process uses a structured database transaction blocks to ensure data integrity across student, address, transport, and hostel mappings.
