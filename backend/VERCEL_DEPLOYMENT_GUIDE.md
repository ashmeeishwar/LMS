# Vercel Deployment Guide for Padepokan SUHU AICENG Backend

## 🚀 Deployment Overview

This guide covers deploying the backend API to Vercel with proper environment variable configuration.

## 📋 Prerequisites

- Vercel account (free tier available)
- Backend code ready in GitHub repository
- Environment variables prepared

## 🔧 Step-by-Step Deployment

### 1. Prepare Backend for Vercel

**Create `vercel.json` for Backend**

```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/backend/server.js"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

**Update Backend Package.json for Vercel**

```json
{
  "scripts": {
    "start": "node server.js",
    "vercel-build": "echo 'No build step required for Node.js'"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### 2. Environment Variables for Vercel

**Required Variables:**

```
PORT=3001
FRONTEND_URL=https://padepokaan-suhu-aiceng.vercel.app
JWT_SECRET=your-super-secret-production-key-change-this
DATABASE_URL=your-database-connection-string
```

**Optional Variables:**

```
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
NODE_ENV=production
```

### 3. Vercel Dashboard Setup

#### Method A: Vercel Dashboard (Recommended)

1. **Go to Vercel Dashboard**

   - Visit https://vercel.com
   - Login with GitHub account

2. **Import Project**

   - Click "New Project"
   - Select your GitHub repository
   - Choose "Padepokan-SUHU-AICENG"

3. **Configure Project**

   - **Framework Preset**: Other
   - **Root Directory**: `backend/`
   - **Build Command**: (leave empty)
   - **Output Directory**: (leave empty)
   - **Install Command**: `npm install`

4. **Environment Variables**
   - Go to Settings > Environment Variables
   - Add all required variables
   - **Important**: Mark as "Production" environment

#### Method B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from backend directory
cd backend
vercel

# Follow prompts to configure
```

### 4. Database Configuration for Production

#### Option A: Supabase (Recommended)

1. Create Supabase account at https://supabase.com
2. Create new project
3. Get connection string from Settings > Database
4. Add to Vercel as `DATABASE_URL`

#### Option B: Vercel Postgres

1. In Vercel dashboard, go to Storage > Postgres
2. Create new database
3. Get connection string automatically
4. Vercel will auto-configure `POSTGRES_URL`

### 5. Testing Deployment

**Health Check**

```bash
curl https://your-backend-domain.vercel.app/api/health
```

**Test Authentication**

```bash
curl -X POST https://your-backend-domain.vercel.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","nickname":"Test User","password":"password123"}'
```

## 🔐 Security Best Practices

### Environment Variables Security

- Never commit `.env` files to GitHub
- Use Vercel's environment variables interface
- Rotate JWT secrets regularly
- Use different secrets for development/production

### CORS Configuration

Ensure your backend allows requests from your frontend domain:

```javascript
app.use(
  cors({
    origin: [
      'https://padepokaan-suhu-aiceng.vercel.app',
      'http://localhost:168', // for development
    ],
    credentials: true,
  })
);
```

### Database Security

- Use SSL connections in production
- Enable database firewall rules
- Regular backups
- Monitor for suspicious activity

## 🐛 Troubleshooting Common Issues

### Port Configuration

Vercel automatically assigns port via `process.env.PORT`

```javascript
const PORT = process.env.PORT || 3001;
```

### Database Connection Issues

```javascript
// Use SSL in production
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false,
});
```

### CORS Errors

- Check FRONTEND_URL environment variable
- Verify CORS configuration matches deployed frontend URL
- Test with exact domain (including https://)

### Environment Variables Not Loading

- Restart deployment after adding new variables
- Check variable names match code exactly
- Verify variable scope (Production vs Preview)

## 📊 Monitoring and Logs

### Vercel Logs

- Go to project > Functions > server.js
- View real-time logs
- Monitor for errors

### Health Monitoring

Set up monitoring with:

- **UptimeRobot**: Free website monitoring
- **Better Stack**: Advanced monitoring
- **Vercel Analytics**: Built-in analytics

## 🔄 CI/CD Setup

### Automatic Deployments

Enable in Vercel Settings:

- Deployments > Git Integration
- Automatic deployments on push to main branch

### Preview Deployments

- Create feature branches for testing
- Vercel automatically creates preview deployments
- Test with preview environment variables

## 💾 Backup Strategy

### Database Backups

```bash
# Manual backup script
cd backend
npm run backup

# Automated backups (cron job)
# Set up daily backups via GitHub Actions
```

### Code Backups

- GitHub provides code backup
- Regular database exports to cloud storage
- Document backup procedures

## 🚀 Production Readiness Checklist

- [ ] Environment variables configured in Vercel
- [ ] Database connection tested
- [ ] CORS configured for production domain
- [ ] SSL certificates verified
- [ ] Health check endpoint working
- [ ] Error logging configured
- [ ] Backup procedures documented
- [ ] Monitoring setup
- [ ] Performance testing completed

## 📞 Support Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Supabase Documentation**: https://supabase.com/docs
- **Node.js on Vercel**: https://vercel.com/docs/concepts/functions/serverless-functions

## 🎯 Next Steps After Deployment

1. **Update Frontend API URLs**

   - Change frontend to use deployed backend URL
   - Update environment variables in frontend deployment

2. **Test End-to-End**

   - Test registration/login flow
   - Verify lesson progress tracking
   - Check error handling

3. **Monitor Performance**
   - Set up monitoring alerts
   - Track response times
   - Monitor error rates

---

_Last updated: 2026-01-05_  
_Deployment ready for production use_
