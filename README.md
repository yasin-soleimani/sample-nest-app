# Yasin University - NestJS Backend Project

پروژه NestJS با Prisma و MySQL برای دانشگاه یاسین

## ویژگی‌ها

- ✅ NestJS Framework
- ✅ Prisma ORM با MySQL
- ✅ User Service کامل با CRUD operations
- ✅ Validation با class-validator
- ✅ Error Handling مناسب
- ✅ TypeScript
- ✅ RESTful API

## پیش‌نیازها

- Node.js (v18 یا بالاتر)
- MySQL (v8.0 یا بالاتر)
- npm یا yarn یا bun

## نصب و راه‌اندازی

### 1. نصب وابستگی‌ها

```bash
npm install
# یا
yarn install
# یا
bun install
```

### 2. تنظیم دیتابیس

فایل `.env` را در ریشه پروژه ایجاد کنید:

```env
DATABASE_URL="mysql://username:password@localhost:3306/yasin_univercity?schema=public"
```

**توجه:** `username` و `password` را با اطلاعات دیتابیس MySQL خود جایگزین کنید.

### 3. ایجاد دیتابیس

در MySQL دیتابیس را ایجاد کنید:

```sql
CREATE DATABASE yasin_univercity;
```

### 4. اجرای Migration

```bash
npm run prisma:migrate
```

این دستور:
- Migration های Prisma را اجرا می‌کند
- Prisma Client را تولید می‌کند

### 5. تولید Prisma Client (در صورت نیاز)

```bash
npm run prisma:generate
```

## اجرای پروژه

### حالت Development

```bash
npm run start:dev
```

### حالت Production

```bash
npm run build
npm run start:prod
```

پروژه روی پورت `3000` اجرا می‌شود: `http://localhost:3000`

## API Endpoints

### Users

#### ایجاد کاربر جدید
```http
POST /users
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "نام کاربر"
}
```

#### دریافت لیست کاربران
```http
GET /users
```

#### دریافت کاربر با ID
```http
GET /users/:id
```

#### به‌روزرسانی کاربر
```http
PATCH /users/:id
Content-Type: application/json

{
  "email": "newemail@example.com",
  "name": "نام جدید"
}
```

#### حذف کاربر
```http
DELETE /users/:id
```

## ساختار پروژه

```
yasin-univercity/
├── prisma/
│   └── schema.prisma          # Schema دیتابیس Prisma
├── src/
│   ├── prisma/
│   │   ├── prisma.service.ts  # سرویس Prisma
│   │   └── prisma.module.ts   # ماژول Prisma
│   ├── user/
│   │   ├── dto/
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── user.controller.ts # کنترلر User
│   │   ├── user.service.ts    # سرویس User
│   │   └── user.module.ts     # ماژول User
│   ├── app.module.ts          # ماژول اصلی
│   └── main.ts               # نقطه ورود برنامه
├── .env                      # متغیرهای محیطی (ایجاد کنید)
├── .env.example             # نمونه فایل .env
├── package.json
├── tsconfig.json
└── nest-cli.json
```

## دستورات مفید

```bash
# Build پروژه
npm run build

# اجرای lint
npm run lint

# Format کد
npm run format

# باز کردن Prisma Studio
npm run prisma:studio

# اجرای تست‌ها
npm run test
```

## نکات مهم

1. **فایل `.env`**: این فایل را خودتان ایجاد کنید و اطلاعات دیتابیس را در آن قرار دهید.
2. **Migration**: قبل از اجرای پروژه حتماً migration ها را اجرا کنید.
3. **Prisma Client**: بعد از هر تغییر در `schema.prisma` باید `prisma generate` را اجرا کنید.

## خطاهای رایج

### خطای اتصال به دیتابیس
- مطمئن شوید MySQL در حال اجرا است
- اطلاعات دیتابیس در `.env` را بررسی کنید
- دیتابیس را ایجاد کرده باشید

### خطای Prisma Client
```bash
npm run prisma:generate
```

## توسعه‌دهنده

پروژه دانشگاهی - دانشگاه یاسین

## لایسنس

MIT
