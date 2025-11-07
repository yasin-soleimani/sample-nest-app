# راهنمای نصب و راه‌اندازی پروژه

این راهنما به صورت گام به گام نحوه نصب و راه‌اندازی پروژه را توضیح می‌دهد.

## گام 1: بررسی پیش‌نیازها

قبل از شروع، مطمئن شوید که موارد زیر نصب شده‌اند:

- **Node.js** (نسخه 18 یا بالاتر)
  - برای بررسی: `node --version`
  - دانلود از: https://nodejs.org/

- **MySQL** (نسخه 8.0 یا بالاتر)
  - برای بررسی: `mysql --version`
  - دانلود از: https://dev.mysql.com/downloads/mysql/

- **npm** یا **yarn** یا **bun** (معمولاً با Node.js نصب می‌شود)
  - برای بررسی: `npm --version`

## گام 2: نصب وابستگی‌ها

در ترمینال، در پوشه پروژه دستور زیر را اجرا کنید:

```bash
npm install
```

یا در صورت استفاده از yarn:

```bash
yarn install
```

یا در صورت استفاده از bun:

```bash
bun install
```

این دستور تمام وابستگی‌های پروژه را نصب می‌کند.

## گام 3: تنظیم دیتابیس MySQL

### 3.1. ایجاد دیتابیس

در MySQL، دیتابیس را ایجاد کنید:

```sql
CREATE DATABASE yasin_univercity;
```

یا از طریق خط فرمان:

```bash
mysql -u root -p -e "CREATE DATABASE yasin_univercity;"
```

### 3.2. ایجاد فایل .env

در ریشه پروژه، فایل `.env` را ایجاد کنید و محتوای زیر را در آن قرار دهید:

```env
DATABASE_URL="mysql://username:password@localhost:3306/yasin_univercity?schema=public"
```

**توجه مهم:**
- `username` را با نام کاربری MySQL خود جایگزین کنید (معمولاً `root`)
- `password` را با رمز عبور MySQL خود جایگزین کنید
- اگر MySQL روی پورت دیگری اجرا می‌شود، `3306` را تغییر دهید
- اگر دیتابیس را با نام دیگری ایجاد کرده‌اید، `yasin_univercity` را تغییر دهید

**مثال:**
```env
DATABASE_URL="mysql://root:mypassword@localhost:3306/yasin_univercity?schema=public"
```

## گام 4: اجرای Migration

برای ایجاد جداول در دیتابیس، دستور زیر را اجرا کنید:

```bash
npm run prisma:migrate
```

این دستور:
1. Migration های Prisma را اجرا می‌کند
2. جداول را در دیتابیس ایجاد می‌کند
3. Prisma Client را تولید می‌کند

**نکته:** در اولین اجرا، Prisma از شما نامی برای migration می‌پرسد. می‌توانید نامی مانند `init` را وارد کنید.

## گام 5: تولید Prisma Client

در صورت نیاز، می‌توانید Prisma Client را به صورت دستی تولید کنید:

```bash
npm run prisma:generate
```

## گام 6: اجرای پروژه

### حالت Development (توسعه)

```bash
npm run start:dev
```

این دستور پروژه را در حالت watch اجرا می‌کند و با هر تغییر در کد، به صورت خودکار restart می‌شود.

### حالت Production (تولید)

```bash
npm run build
npm run start:prod
```

## گام 7: بررسی اجرای پروژه

پس از اجرای پروژه، باید پیام زیر را در ترمینال ببینید:

```
Application is running on: http://localhost:3000
```

برای تست API، می‌توانید از Postman یا curl استفاده کنید:

```bash
# دریافت لیست کاربران
curl http://localhost:3000/users

# ایجاد کاربر جدید
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test User"}'
```

## عیب‌یابی

### خطای اتصال به دیتابیس

- مطمئن شوید MySQL در حال اجرا است
- اطلاعات دیتابیس در `.env` را بررسی کنید
- دیتابیس را ایجاد کرده باشید

### خطای Prisma Client

```bash
npm run prisma:generate
```

### خطای Port در حال استفاده

اگر پورت 3000 در حال استفاده است، می‌توانید در `src/main.ts` پورت را تغییر دهید.

## دستورات مفید

```bash
# Build پروژه
npm run build

# اجرای lint
npm run lint

# Format کد
npm run format

# باز کردن Prisma Studio (GUI برای دیتابیس)
npm run prisma:studio

# اجرای تست‌ها
npm run test
```

## ساختار فایل‌های مهم

- `package.json` - وابستگی‌ها و اسکریپت‌ها
- `prisma/schema.prisma` - Schema دیتابیس
- `src/main.ts` - نقطه ورود برنامه
- `.env` - متغیرهای محیطی (باید خودتان ایجاد کنید)

## پشتیبانی

در صورت بروز مشکل، فایل `README.md` را مطالعه کنید.
