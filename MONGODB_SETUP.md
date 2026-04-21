# MongoDB Atlas Setup Guide

## Prerequisites
- A MongoDB Atlas account (free tier available at mongodb.com/atlas)

---

## Step 1: Create MongoDB Atlas Account

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Start Free" or "Sign Up"
3. Sign up with Google, GitHub, or email
4. Verify your email if using email signup

---

## Step 2: Create a Free Cluster

1. After login, click **"Build a Database"**
2. Choose the **FREE tier** (Shared cluster)
3. Select a provider/region closest to you:
   - **AWS** - recommended for most users
   - Region: e.g., `Mumbai (ap-south-1)` or `Singapore (ap-southeast-1)`
4. Click **"Create"**
5. Wait for cluster deployment (~3-5 minutes)

---

## Step 3: Create a Database User

1. Go to **Security** → **Database Access**
2. Click **"Add New Database User"**
3. Configure:
   - **Authentication Method**: Password
   - **Username**: `claudelogbook_admin` (or your choice)
   - **Password**: Click "Auto-Generate" or set your own
   - **Database Privileges**: `Read and write to any database`
4. Click **"Add User"**

> **IMPORTANT**: Save the password securely - you won't see it again!

---

## Step 4: Configure Network Access

1. Go to **Security** → **Network Access**
2. Click **"Add IP Address"**
3. For development, click **"Allow Access from Anywhere"**
   - (In production, restrict to your server's IP)
4. Click **"Confirm"**

---

## Step 5: Get Your Connection String

1. Go to **Deployment** → **Database**
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string:

```
mongodb+srv://<username>:<password>@<cluster-name>.lbuku8g.mongodb.net/<dbname>
```

Example:
```
mongodb+srv://claudelogbook_admin:YOUR_PASSWORD@cluster0.lbuku8g.mongodb.net/roombook
```

---

## Step 6: Update Your Backend .env File

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://claudelogbook_admin:YOUR_PASSWORD@cluster0.lbuku8g.mongodb.net/roombook
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Create the database
In your connection string, `roombook` is the database name. MongoDB will create it automatically when you first write data.

---

## Step 7: Test the Connection

1. Make sure MongoDB Atlas cluster status shows **"Available"**
2. From your backend directory, run:
   ```bash
   cd backend
   npm run dev
   ```
3. You should see: `MongoDB Connected: cluster0-shard-00-00-xxx.mongodb.net`

---

## Troubleshooting

### "Timeout connecting to cluster"
- Check Network Access allows your IP
- Verify username/password are correct
- Ensure cluster status is "Available"

### "Authentication failed"
- Double-check the password (特殊字符 must be URL-encoded: `@` → `%40`)
- Verify database user has correct privileges

### "Cluster not found"
- Your cluster name in the connection string must match exactly

---

## Security Best Practices

1. **Never commit `.env` files** - already in .gitignore
2. **Use strong passwords** - at least 12 characters
3. **Restrict network access** in production
4. **Enable VPC Peering** for production deployments
5. **Enable Atlas Data API** if building serverless frontend

---

## Current Project Credentials

Your current `.env` has:
- **Username**: `bhallaabhishek2112_db_user`
- **Cluster**: `Cluster0`
- **Database**: (none specified - will default to `test`)

To use these existing credentials, update the URI:
```env
MONGO_URI=mongodb+srv://bhallaabhishek2112_db_user:U4Ovt2bzFv9smFGG@cluster0.lbuku8g.mongodb.net/roombook
```
