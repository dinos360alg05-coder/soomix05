# Modern Portfolio Website

A clean, professional, and fully responsive portfolio website built with HTML, CSS, and JavaScript. Features dark/light mode, smooth animations, and a modern design.

## 🌟 Features

### General Features
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Dark/Light mode toggle with localStorage persistence
- ✅ Smooth scroll animations using AOS.js
- ✅ Modern and professional design
- ✅ SEO optimized with meta tags
- ✅ Clean and organized code with comments
- ✅ Custom preloader animation
- ✅ Scroll to top button
- ✅ Sticky navigation header

### Sections
1. **Hero Section**
   - Professional introduction
   - Call-to-action buttons
   - Social media links
   - Avatar/illustration placeholder

2. **About Me Section**
   - Personal description
   - Current goals
   - Tools I use with icons

3. **Skills Section**
   - Frontend development skills with progress bars
   - Backend development skills with progress bars
   - Other tools and skills with badges
   - Animated skill bars on scroll

4. **Projects Section**
   - Project cards with images
   - Project descriptions
   - Tech stack tags
   - Live demo and GitHub links
   - Detailed project pages

5. **Contact Section**
   - Contact form (EmailJS ready)
   - Contact information cards
   - Social media links

### Technical Features
- CSS Variables for easy customization
- Mobile-first responsive design
- Smooth animations and transitions
- Intersection Observer API for performance
- Accessibility features
- Custom scrollbar
- Keyboard navigation support

## 📁 Folder Structure

```
portfolio-website/
├── assets/
│   ├── images/          # Project images and avatars
│   └── icons/           # Favicon and icons
├── css/
│   └── style.css        # Main stylesheet
├── js/
│   └── main.js          # Main JavaScript file
├── projects/
│   ├── project1.html    # Project detail pages
│   ├── project2.html
│   ├── project3.html
│   └── project4.html
├── index.html           # Main homepage
└── README.md            # This file
```

## 🚀 Getting Started

### 1. Download or Clone
Download the project or clone it to your local machine.

### 2. Customize Your Information

#### Update Personal Information
Open `index.html` and replace:
- `Your Name` with your actual name
- `your.email@example.com` with your email
- `yourusername` with your GitHub/LinkedIn usernames
- Update the description, goals, and skills

#### Update Meta Tags (SEO)
In `index.html`, update:
- `<meta name="description">` - Your portfolio description
- `<meta name="author">` - Your name
- `<meta property="og:*">` - Open Graph tags for social sharing
- `<title>` - Your name and title

### 3. Add Your Projects

#### Update Project Cards
In `index.html`, find the Projects section and update:
- Project images (`assets/images/project1.jpg`)
- Project titles and descriptions
- Tech stack tags
- Demo and GitHub links

#### Create Project Detail Pages
Copy `projects/project1.html` and customize for each project:
- Update project title, description, and meta information
- Add features, tech stack, challenges, and learnings
- Replace screenshot images
- Update demo and GitHub links

### 4. Add Images

Add your images to the `assets/images/` folder:
- `avatar.svg` - Your profile image or illustration
- `og-image.jpg` - Open Graph image for social sharing (1200x630px)
- `project1.jpg`, `project2.jpg`, etc. - Project screenshots
- `favicon.png` - Website favicon (32x32px or 64x64px)

### 5. Setup Contact Form

#### Option 1: EmailJS (Recommended)
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Get your Public Key, Service ID, and Template ID
3. In `js/main.js`, uncomment the EmailJS initialization:
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```
4. Uncomment the EmailJS send function and add your credentials

#### Option 2: FormSubmit
1. Visit [FormSubmit.co](https://formsubit.co/)
2. Update the form action in `index.html`:
```html
<form action="https://formsubmit.co/your@email.com" method="POST">
```

### 6. Customize Colors

Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #3b82f6;      /* Main color */
    --secondary-color: #8b5cf6;    /* Secondary color */
    --accent-color: #10b981;       /* Accent color */
    /* ... other variables */
}
```

## 🎨 Customization Tips

### Change Fonts
Replace Google Fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

Update font variables in `css/style.css`:
```css
--body-font: 'YourBodyFont', sans-serif;
--title-font: 'YourTitleFont', sans-serif;
```

### Modify Animations
Adjust AOS settings in `js/main.js`:
```javascript
AOS.init({
    duration: 1000,      // Animation duration
    easing: 'ease-in-out',
    once: true,
    offset: 100,
});
```

### Add More Sections
Copy an existing section from `index.html` and modify it. Don't forget to:
- Update the section ID
- Add it to the navigation menu
- Style it in `css/style.css`

## 📱 Responsive Breakpoints

- **Desktop:** 992px and above
- **Tablet:** 768px - 991px
- **Mobile:** 320px - 767px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is free to use for personal and commercial purposes. Feel free to customize it to your needs!

## 💡 Tips for Success

1. **Add Real Projects**: Replace placeholder projects with your actual work
2. **Use Quality Images**: Add high-quality screenshots and photos
3. **Write Compelling Descriptions**: Make your project descriptions engaging
4. **Keep It Updated**: Regularly update your portfolio with new projects
5. **Test Responsiveness**: Check your site on different devices
6. **Optimize Images**: Compress images for faster loading
7. **Add Analytics**: Consider adding Google Analytics to track visitors

## 🐛 Troubleshooting

### Images Not Loading
- Check image paths are correct
- Ensure images are in the `assets/images/` folder
- Verify image file extensions match the HTML

### Dark Mode Not Working
- Check browser localStorage is enabled
- Clear browser cache and reload

### Contact Form Not Working
- Ensure EmailJS or FormSubmit is properly configured
- Check browser console for errors

## 📞 Support

If you need help customizing your portfolio, check:
- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools](https://www.w3schools.com/)
- [CSS-Tricks](https://css-tricks.com/)

## 🎓 Learning Resources

- [HTML Tutorial](https://www.w3schools.com/html/)
- [CSS Tutorial](https://www.w3schools.com/css/)
- [JavaScript Tutorial](https://javascript.info/)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)

---

**Good luck with your portfolio!** 🚀

Built with ❤️ using HTML, CSS, and JavaScript
