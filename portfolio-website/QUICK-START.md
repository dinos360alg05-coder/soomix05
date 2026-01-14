# 🚀 Quick Start Guide

Welcome to your new portfolio website! Follow these simple steps to get it up and running.

## ✅ Step 1: Open in Browser (2 minutes)

1. Open `index.html` in your web browser
2. You should see your portfolio with placeholder content

## ✅ Step 2: Customize Your Information (10 minutes)

### Edit index.html

Find and replace these placeholders:

#### Personal Information
- `Your Name` → Your actual name
- `your.email@example.com` → Your email address
- `yourusername` → Your GitHub username
- `linkedin.com/in/yourusername` → Your LinkedIn profile

#### Hero Section (Lines 104-130)
```html
<h1 class="hero__title">
    Hi, I'm <span class="hero__name">Your Name</span>
</h1>
```
Replace with your name.

#### About Section (Lines 163-180)
Update your bio, description, and goals.

#### Skills Section (Lines 234-345)
- Update skill percentages to match your actual skill level
- Add or remove skills as needed

## ✅ Step 3: Add Your Projects (15 minutes)

### Update Project Cards (Lines 364-481)

For each project, update:
```html
<h3 class="project__title">Your Project Name</h3>
<p class="project__description">Your project description</p>
<span class="tech-tag">YourTech</span>
<a href="https://your-demo-link.com">Live Demo</a>
<a href="https://github.com/you/project">GitHub</a>
```

### Project Images
- Use `assets/images/placeholder-generator.html` to create placeholder images
- Or add your own project screenshots to `assets/images/`
- Name them: `project1.jpg`, `project2.jpg`, etc.

## ✅ Step 4: Setup Contact Form (5 minutes)

### Option A: EmailJS (Recommended)
1. Go to [emailjs.com](https://www.emailjs.com/) and create account
2. Get your Public Key
3. Open `js/main.js` (line 211)
4. Uncomment and add your key:
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```

### Option B: FormSubmit (Easier)
1. In `index.html`, add to form tag:
```html
<form action="https://formsubmit.co/your@email.com" method="POST">
```

## ✅ Step 5: Customize Colors (Optional - 3 minutes)

Open `css/style.css` (lines 10-14):

```css
--primary-color: #3b82f6;     /* Your brand color */
--secondary-color: #8b5cf6;   /* Accent color */
--accent-color: #10b981;      /* Success color */
```

## ✅ Step 6: Add Images (10 minutes)

Add these images to `assets/images/`:

### Required Images:
- `avatar.svg` or `avatar.png` - Your profile picture (400x400px)
- `project1.jpg` through `project4.jpg` - Project screenshots
- `og-image.jpg` - Social media preview (1200x630px)

### Add Favicon:
Add `favicon.png` to `assets/icons/` (32x32px or 64x64px)

## ✅ Step 7: Test Your Website (5 minutes)

1. **Test Dark Mode**: Click moon/sun icon in header
2. **Test Mobile View**: 
   - Chrome: Press F12 → Click phone icon
   - Or resize browser window
3. **Test Navigation**: Click menu links
4. **Test Contact Form**: Fill and submit
5. **Test Animations**: Scroll down and watch elements animate

## 🎨 Optional Enhancements

### Add Google Analytics
```html
<!-- Add before </head> in index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
```

### Change Fonts
In `index.html` (line 33):
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap">
```

## 📱 Going Live

### Option 1: GitHub Pages (Free)
1. Create GitHub repository
2. Upload all files
3. Settings → Pages → Enable
4. Your site: `username.github.io/repository`

### Option 2: Netlify (Free)
1. Sign up at [netlify.com](https://www.netlify.com/)
2. Drag and drop your folder
3. Get instant live URL

### Option 3: Vercel (Free)
1. Sign up at [vercel.com](https://vercel.com/)
2. Import your project
3. Deploy automatically

## 🆘 Common Issues

### Images Not Showing?
- Check file paths are correct
- Ensure images are in `assets/images/`
- Check file extensions match HTML

### Dark Mode Not Working?
- Clear browser cache (Ctrl+Shift+Delete)
- Try in incognito mode

### Form Not Sending?
- Check EmailJS credentials
- Look for errors in browser console (F12)
- Make sure you're not testing on `file://` URLs

## ✨ You're Done!

Your portfolio is ready! Here's what to do next:

1. **Test everything** - Click all links and buttons
2. **Share with friends** - Get feedback
3. **Add real projects** - Replace placeholders
4. **Keep updating** - Add new projects regularly

## 📚 Need More Help?

- Read full `README.md` for detailed instructions
- Check HTML/CSS/JS files - they have helpful comments
- Google any error messages you see
- Ask on [Stack Overflow](https://stackoverflow.com/)

---

**Congratulations! You now have a professional portfolio website! 🎉**

Time to impress potential employers and clients!
