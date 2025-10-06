# Influtics Clone 🎬  
A clean, modern web application built with **Next.js** and **Tailwind CSS**, inspired by the Influtics landing page.  
This project recreates the same visual style, animations, and layout as the original site — but is fully custom built from scratch using React components.

---

## 🚀 About the Project  

The goal of this project was to understand how modern landing pages are structured and styled using **Next.js** and **Tailwind CSS**.  
It includes multiple sections such as a responsive navigation bar, hero section, services/features area, premium video previews, pricing cards, and a footer — all designed to look professional and work smoothly across devices.  

It’s a great example of how to build a real-world frontend project using React and Tailwind.  

---

## 🧩 Tech Stack  

- **Next.js** – Framework for building React apps with routing and SSR support.  
- **React.js** – Component-based JavaScript library for UI.  
- **Tailwind CSS** – Utility-first CSS framework for styling.  
- **Vercel** – (Optional) for hosting and deployment.  

---

## 🏗 Folder Structure  

Influtics-clone/
│
├── public/
│ ├── assets/
│ │ └── services.jpg
│ └── images/
│ ├── video-1.mp4
│ ├── video-2.mp4
│ └── video-3.mp4
│
├── src/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── Hero.jsx
│ │ ├── Features.jsx
│ │ ├── Pricing.jsx
│ │ ├── PremiumVideos.jsx
│ │ └── Footer.jsx
│ │
│ ├── pages/
│ │ ├── _app.js
│ │ └── index.jsx
│ │
│ └── styles/
│ └── globals.css
│
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md

yaml
Copy code

---

## ⚙️ Getting Started  

### 1️⃣ Clone the repository  
```bash
git clone https://github.com/your-username/influtics-clone.git
cd influtics-clone
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Run the development server
bash
Copy code
npm run dev
Then open your browser and go to 👉 http://localhost:3000

4️⃣ Build for production
bash
Copy code
npm run build
npm start
💡 Features
Fully responsive layout (mobile-first design).

Modern landing page sections (Navbar, Hero, Services, Pricing, Videos, Footer).

Smooth video backgrounds and auto-playing media.

Clean Tailwind-based styling with utility classes.

Easy to customize or extend for new projects.

🧠 What I Learned
Building this project helped me understand:

How to set up and configure Tailwind in a Next.js project.

The difference between global and component-level CSS.

How to manage static files (images, videos) inside the public directory.

Creating reusable React components for different UI sections.

Handling Next.js routing and _app.js global configurations.

🖼 Preview
Add a screenshot or GIF of your homepage once the design is complete
Example:

markdown
Copy code
![Influtics Clone Preview](./public/assets/screenshot.png)
🌐 Deployment
Once the project is ready, you can deploy it easily using Vercel (recommended for Next.js):

bash
Copy code
npm install -g vercel
vercel
Your site will be live in a few seconds 🎉

👩‍💻 Author
Prachi Shardul
📍 India
💼 Aspiring Java Developer | Frontend Enthusiast
🔗 GitHub • LinkedIn