# বটিফাই বাংলাদেশ (Botify Bangladesh) — অ্যাডমিন প্যানেল ও সিস্টেম আর্কিটেকচার প্ল্যান

> এই ডকুমেন্টটি **Botify Bangladesh System Operation Manual (v3.0)**-এর ওপর ভিত্তি করে তৈরি করা হয়েছে। এর মূল লক্ষ্য হলো বর্তমান Google Sheets + Apps Script ভিত্তিক ম্যানুয়াল অপারেশনকে একটি **মিনিমাল, দ্রুত ও সহজে ম্যানেজেবল ওয়েব অ্যাডমিন প্যানেলে** রূপান্তর করা।

---

## ১. অ্যাডমিন প্যানেলের ডিজাইন ও লেআউট কনসেপ্ট

পাবলিক হোম পেজের (চ্যাম্ফার্ড কর্নার, হেভি গ্রিড ও হার্ডওয়্যার প্লেট) মতো না হয়ে, অ্যাডমিন প্যানেলটি হবে **সম্পূর্ণ মিনিমাল, ক্লিন এবং ফোকাসড (Linear / Vercel / Notion-স্টাইল)** যাতে অ্যাডমিন ও কো-অর্ডিনেটররা দ্রুত কাজ করতে পারেন:

- **লেআউট স্ট্রাকচার**:
  - **সাইডবার (Sidebar)**: বাম পাশে ফিক্সড মিনিমাল সাইডবার (`w-60` / `240px`), যেখানে থাকবে মূল নেভিগেশন, লগইন করা ইউজারের প্রোফাইল ও রোল ব্যাজ এবং মোবাইলের জন্য রেসপন্সিভ ড্রয়ার।
  - **মেইন কন্টেইনার (Max-Width)**: ডান পাশে ক্লিন হোয়াইট/স্ল্যাট ব্যাকগ্রাউন্ডের ভেতর **`max-w-7xl mx-auto`** কন্টেইনার, যাতে বড় মনিটরেও কন্টেন্ট ছড়িয়ে না যায় এবং পড়তে/ম্যানেজ করতে আরামদায়ক হয়।
  - **কম্পোনেন্ট**: `shadcn/ui`-এর মিনিমাল টেবিল, ডায়ালগ/ড্রয়ার, ট্যাব, ব্যাজ এবং ফর্ম ইনপুট ব্যবহার করা হবে।
- **রোল-ভিত্তিক অ্যাক্সেস কন্ট্রোল (RBAC)**:
  - `HQ_ADMIN`: পুরো সিস্টেমের ফুল কন্ট্রোল (পোস্ট, সব ক্যাম্পাস, প্রতিনিধি, মেম্বার ট্রান্সফার, সেটিংস ও রিপোর্ট)।
  - `CAMPUS_COORDINATOR` / `ASSISTANT_COORDINATOR`: কেবল নিজ নিজ ক্যাম্পাসের মেম্বার লিস্ট দেখা এবং স্ট্যাটাস (`Pending` → `Contacted` → `Added to Group`) আপডেট করার অ্যাক্সেস।
  - `MEMBER`: অ্যাডমিন প্যানেলে ঢোকার অনুমতি নেই (রিডাইরেক্ট হবে `/`-এ)।

---

## ২. Google Docs SOP (v3.0) → ওয়েব প্ল্যাটফর্ম ম্যাপিং

পুরনো ম্যানুয়াল সিস্টেমের প্রতিটি অংশ অ্যাডমিন প্যানেলে যেভাবে কাজ করবে:

| পুরনো সিস্টেম (Google Sheets / Apps Script v3.0) | নতুন অ্যাডমিন প্যানেল ফিচার |
|---|---|
| `Form Responses 1` + অফিশিয়াল গুগল ফর্ম | ওয়েবসাইটের নিজস্ব **Member Registration Form** (`/join` বা মডাল) + অটো ডেটা নরমালাইজেশন |
| `All_Members_Log` + `BTF-[CODE]-001` | PostgreSQL `Member` টেবিল + অটো ইউনিক সিরিয়াল জেনারেটর (`BTF-DPI-001`) ও ডুপ্লিকেট ডিটেকশন |
| বাংলা ডিজিট (`০-৯`) → ইংরেজি + WhatsApp লিংক | ফর্ম সাবমিটের সময়ই অটো ইংরেজি নম্বর ফরম্যাটিং ও `wa.me/8801...` বাটন |
| `Botify_[Code]_Members` (আলাদা শিট) | **Campus Filter** সহ রোল-ভিত্তিক মেম্বার টেবিল (কো-অর্ডিনেটর শুধু নিজের ক্যাম্পাস দেখবে) |
| `Other_Polytechnics` ট্যাব | **Unassigned / Other Leads** ট্যাব (`BTF-OTH-...` আইডি সহ) |
| `🔁 সিলেক্টেড সদস্য ট্রান্সফার (জিরো-টাইপিং)` | চেকবক্স সিলেকশন + **Transfer Modal** (ড্রপডাউন থেকে ক্যাম্পাস সিলেক্ট করে ১-ক্লিকে মুভ) |
| `📦 Other_Polytechnics থেকে অটো-মুভ` | **Keyword Bulk Auto-Move** টুল (কমা-সেপারেটেড কীওয়ার্ড দিয়ে একসাথে ক্যাম্পাসে মুভ) |
| `Campus_Config` + `➕ নতুন ক্যাম্পাস ও প্রতিনিধি` | **Campus Network CRUD** (১ ক্লিকে ক্যাম্পাস ও প্রতিনিধি যোগ/আপডেট + হোম পেজ অটো আপডেট) |
| `Dashboard` (৩০ দিনের ১৫+ মেম্বার টার্গেট) | **Live Admin Dashboard** (কোনো ঘণ্টার সিঙ্ক ছাড়াই রিয়েল-টাইম মেম্বার কাউন্ট ও টার্গেট প্রগ্রেস) |
| `Tech Fact` ও কমিউনিটি আপডেট | **Posts & Announcements CMS** (অ্যাডমিন থেকে ডাইনামিক পোস্ট পাবলিশ) |

---

## ৩. ধাপে ধাপে ইমপ্লিমেন্টেশন রোডম্যাপ (Phased Plan)

### ধাপ ১ (Phase 1): মিনিমাল অ্যাডমিন লেআউট, অথ গার্ড ও পোস্ট ম্যানেজমেন্ট *(প্রথম ধাপ)*
প্রথমে অ্যাডমিন প্যানেলের মূল কাঠামো তৈরি করে **পোস্ট সিস্টেম** চালু করা হবে, যাতে নিয়মিত আপডেট, টেক ফ্যাক্ট ও অ্যানাউন্সমেন্ট পাবলিশ করা যায়।

1. **অথেন্টিকেশন ও রোল গার্ড**:
   - `prisma/schema.prisma`-এর `User` মডেলে `role` ফিল্ড (`HQ_ADMIN`, `CAMPUS_COORDINATOR`, `ASSISTANT_COORDINATOR`, `MEMBER`) যোগ করা।
   - `(admin)/layout.tsx`-এ সার্ভার-সাইড সেশন ও রোল চেক (লগইন না থাকলে `/login`-এ পাঠানো)।
2. **মিনিমাল অ্যাডমিন শেল (`(admin)/layout.tsx`)**:
   - বাম পাশে মিনিমাল সাইডবার (`Overview`, `Posts`, `Campuses`, `Members`, `Other Leads`, `Settings`)।
   - ডান পাশে `max-w-7xl` মেইন কন্টেন্ট এরিয়া ও টপ হেডার বার।
3. **পোস্ট ম্যানেজমেন্ট (Posts CRUD)**:
   - `/admin/posts`: সব পোস্টের লিস্ট (ফিল্টার: `PUBLISHED` / `DRAFT`, ক্যাটাগরি: `ANNOUNCEMENT`, `TECH_FACT`, `WORKSHOP`, `COMPETITION`, `EVENT`)।
   - `/admin/posts/new` এবং `/admin/posts/[id]/edit`: শিরোনাম (বাংলা/ইংরেজি), স্লাগ, সংক্ষিপ্ত বিবরণ, কভার ইমেজ URL, ক্যাটাগরি, পিন্ড/ফিচার্ড অপশন এবং পাবলিশ টগল।
   - পাবলিক সাইটে পোস্ট/টেক-ফ্যাক্ট সেকশন ডাইনামিকভাবে এই ডেটা দেখাবে।

---

### ধাপ ২ (Phase 2): ক্যাম্পাস নেটওয়ার্ক ও কো-অর্ডিনেটর ম্যানেজমেন্ট
বর্তমানে হোম পেজের ১১টি ক্যাম্পাসের তথ্য কোডের ভেতর হার্ডকোড করা আছে। এই ধাপে সেগুলো সম্পূর্ণ ডাইনামিক ও অ্যাডমিন-ম্যানেজেবল করা হবে।

1. **ক্যাম্পাস ম্যানেজমেন্ট (`/admin/campuses`)**:
   - নতুন ক্যাম্পাস যোগ করা (`code` যেমন `TPI`, `nameBn`, `nameEn`, `isActive`, `targetCount` ডিফল্ট `15`)।
   - ক্যাম্পাস এডিট ও Active/Inactive টগল করা।
   - **বিকল্প/অটো সিঙ্ক**: পাবলিক হোম পেজের `CampusNetworkSection` সরাসরি ডাটাবেজ থেকে লাইভ ক্যাম্পাস ও প্রতিনিধি তালিকা দেখাবে।
2. **প্রতিনিধি (Co-ordinator & Assistant) অ্যাসাইনমেন্ট**:
   - প্রতিটি ক্যাম্পাসের ভেতর `CampusRepresentative` যোগ/পরিবর্তন/রিমুভ করা (নাম, বাংলা নাম, ১১-ডিজিট ফোন, Gmail এবং রোল: `COORDINATOR` বা `ASSISTANT`)।
   - ভবিষ্যতে ওই Gmail দিয়ে ইউজার লগইন করলে সে স্বয়ংক্রিয়ভাবে নিজের ক্যাম্পাসের অ্যাক্সেস পাবে।

---

### ধাপ ৩ (Phase 3): মেম্বার রেজিস্ট্রেশন, পাইপলাইন ও জিরো-টাইপিং ট্রান্সফার
SOP v3.0-এর সবচেয়ে গুরুত্বপূর্ণ অটোমেশনগুলো এই ধাপে ওয়েব অ্যাপে যুক্ত হবে।

1. **ওয়েবসাইট মেম্বার রেজিস্ট্রেশন (`/join` বা ডায়ালগ)**:
   - শিক্ষার্থী ক্যাম্পাস (অথবা "আমার ক্যাম্পাস লিস্টে নেই / Other"), নাম, ডিপার্টমেন্ট, সেমিস্টার, ১১-ডিজিট ফোন, ইমেইল দিয়ে ফর্ম সাবমিট করবে।
   - **অটো প্রসেসিং**:
     - বাংলা ডিজিট (`০–৯`) → ইংরেজি ডিজিটে রূপান্তর এবং `wa.me/880...` লিংক তৈরি।
     - ইমেইল বা ফোন নম্বর চেক করে ডুপ্লিকেট ফ্ল্যাগ (`isDuplicate = true`)।
     - অটো ইউনিক **Member ID** জেনারেট (`BTF-DPI-001` অথবা `BTF-OTH-001`)।
2. **মেম্বার ডিরেক্টরি ও স্ট্যাটাস পাইপলাইন (`/admin/members`)**:
   - সার্চ, ক্যাম্পাস ফিল্টার, ডুপ্লিকেট ফিল্টার ও স্ট্যাটাস ট্যাব (`PENDING`, `CONTACTED`, `ADDED_TO_GROUP`)।
   - প্রতিটি সারিতে সরাসরি **WhatsApp Chat ↗** বাটন এবং ১-ক্লিক স্ট্যাটাস ড্রপডাউন (`Contacted` / `Added to Group`)।
3. **জিরো-টাইপিং সিঙ্গেল ও বাল্ক ট্রান্সফার**:
   - মেম্বার বা `Other Leads` (`/admin/leads`) লিস্ট থেকে এক বা একাধিক মেম্বার চেকবক্স দিয়ে সিলেক্ট করে **"Transfer to Campus"** বাটনে ক্লিক।
   - ড্রপডাউন থেকে নতুন ক্যাম্পাস সিলেক্ট করলেই অটো নতুন `BTF-[NEW_CODE]-XXX` আইডি তৈরি হবে এবং ট্রান্সফার লগ সেভ হবে।
4. **কীওয়ার্ড ভিত্তিক বাল্ক অটো-মুভ (`/admin/leads`)**:
   - `Other` লিস্টে থাকা লিডগুলোর জন্য ক্যাম্পাস কোড ও কীওয়ার্ড (যেমন: `ফেনী, feni, fgpi`) দিলে ম্যাচিং সব লিড এক ক্লিকে টার্গেট ক্যাম্পাসে ট্রান্সফার হয়ে যাবে।

---

### ধাপ ৪ (Phase 4): লাইভ ড্যাশবোর্ড, অ্যানালিটিক্স ও অটোমেটেড ইমেইল
1. **লাইভ অ্যাডমিন ড্যাশবোর্ড (`/admin`)**:
   - মোট সদস্য, পেন্ডিং, কন্ট্যাক্টেড, গ্রুপে অ্যাড হওয়া এবং `Other` লিডের লাইভ কার্ড।
   - ক্যাম্পাস-ভিত্তিক **৩০ দিনের ১৫+ সদস্য টার্গেট** প্রগ্রেস বার ও র‍্যাঙ্কিং টেবিল।
   - সাম্প্রতিক অ্যাক্টিভিটি ফিড (`ActivityLog`)।
2. **অটোমেটেড ইমেইল ও রিপোর্ট (Resend / Nodemailer)**:
   - নতুন রেজিস্ট্রেশনে শিক্ষার্থীকে `BTF-...` আইডিসহ ওয়েলকাম ইমেইল।
   - নতুন সদস্য এলে সংশ্লিষ্ট ক্যাম্পাস প্রতিনিধিকে তাৎক্ষণিক ইমেইল অ্যালার্ট।
   - মেম্বার ট্রান্সফার বা নতুন প্রতিনিধি অনবোর্ডিংয়ে অপশনাল নোটিফিকেশন ইমেইল।
   - সাপ্তাহিক HQ সামারি রিপোর্ট জেনারেটর।

---

## ৪. প্রস্তাবিত ডাটাবেজ স্কিমা (Prisma Schema)

নিচে পুরো সিস্টেমের জন্য পরিচ্ছন্ন **PostgreSQL + Prisma 7** স্কিমা দেওয়া হলো (বিদ্যমান Better Auth মডেল `User`, `Session`, `Account`, `Verification`-এর সাথে সামঞ্জস্যপূর্ণ):

```prisma
// ---------- Enums ----------

enum UserRole {
  HQ_ADMIN
  CAMPUS_COORDINATOR
  ASSISTANT_COORDINATOR
  MEMBER
}

enum PostCategory {
  ANNOUNCEMENT
  TECH_FACT
  WORKSHOP
  COMPETITION
  EVENT
}

enum PostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

enum RepRole {
  COORDINATOR
  ASSISTANT
}

enum MemberStatus {
  PENDING
  CONTACTED
  ADDED_TO_GROUP
  ARCHIVED
}

// ---------- Auth & Users (Existing + Role) ----------

model User {
  id            String    @id
  name          String
  email         String
  emailVerified Boolean   @default(false)
  image         String?
  role          UserRole  @default(MEMBER)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  sessions      Session[]
  accounts      Account[]
  posts         Post[]
  activityLogs  ActivityLog[]

  @@unique([email])
  @@map("user")
}

// ---------- Phase 1: Posts & Content ----------

model Post {
  id          String       @id @default(cuid())
  title       String
  titleBn     String?
  slug        String       @unique
  excerpt     String?
  content     String       @db.Text
  coverImage  String?
  category    PostCategory @default(ANNOUNCEMENT)
  status      PostStatus   @default(DRAFT)
  isPinned    Boolean      @default(false)
  publishedAt DateTime?
  authorId    String
  author      User         @relation(fields: [authorId], references: [id], onDelete: Cascade)
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  @@index([status, category])
  @@index([publishedAt])
  @@map("post")
}

// ---------- Phase 2: Campus Network & Representatives ----------

model Campus {
  id           String   @id @default(cuid())
  code         String   @unique // e.g., DPI, DMPI, FGPI
  nameBn       String
  nameEn       String
  district     String?
  isActive     Boolean  @default(true)
  monthlyGoal  Int      @default(15)
  sortOrder    Int      @default(0)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  representatives CampusRepresentative[]
  members         Member[]

  @@index([isActive, sortOrder])
  @@map("campus")
}

model CampusRepresentative {
  id        String   @id @default(cuid())
  campusId  String
  campus    Campus   @relation(fields: [campusId], references: [id], onDelete: Cascade)
  role      RepRole  @default(COORDINATOR)
  name      String
  nameBn    String?
  phone     String?
  email     String?
  isActing  Boolean  @default(true)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([campusId, role])
  @@index([email])
  @@map("campus_representative")
}

// ---------- Phase 3: Members, Other Leads & Transfers ----------

model Member {
  id             String       @id @default(cuid())
  memberCode     String       @unique // e.g., BTF-DPI-001 or BTF-OTH-001
  fullName       String
  email          String
  phone          String       // Normalized 11-digit English number
  department     String?      // CST, ET, ENT, MT, etc.
  semester       String?
  rawInstitute   String?      // Typed institute name if campusId is null (Other_Polytechnics)
  campusId       String?
  campus         Campus?      @relation(fields: [campusId], references: [id], onDelete: SetNull)
  status         MemberStatus @default(PENDING)
  isDuplicate    Boolean      @default(false)
  notes          String?
  contactedAt    DateTime?
  addedToGroupAt DateTime?
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  @@index([campusId, status])
  @@index([email])
  @@index([phone])
  @@index([status])
  @@map("member")
}

// ---------- Phase 4: Audit & Transfer Logs ----------

model ActivityLog {
  id          String   @id @default(cuid())
  actorId     String?
  actor       User?    @relation(fields: [actorId], references: [id], onDelete: SetNull)
  action      String   // e.g., POST_PUBLISHED, MEMBER_TRANSFERRED, CAMPUS_CREATED
  entityType  String   // Post, Campus, Member
  entityId    String
  metadata    Json?    // Store oldCampusCode -> newCampusCode, keywords, etc.
  createdAt   DateTime @default(now())

  @@index([entityType, entityId])
  @@index([createdAt])
  @@map("activity_log")
}
```

---

## ৫. পরবর্তী পদক্ষেপ (Next Step)

আপনি এই প্ল্যানটি রিভিউ করে কনফার্ম করলে আমরা **ধাপ ১ (Phase 1)** দিয়ে কাজ শুরু করবো:
1. `prisma/schema.prisma`-তে `UserRole` এবং `Post` মডেল যোগ করে ডাটাবেজে পুশ করা।
2. অ্যাডমিন রোল গার্ড + মিনিমাল সাইডবার ও `max-w-7xl` লেআউট (`src/app/(admin)/layout.tsx`) তৈরি করা।
3. **Posts Management** (`/admin/posts`) তৈরি ও পাবলিক সাইটের সাথে সংযুক্ত করা।
