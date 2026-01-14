# GigFlow-Mini Freelance Marketplace

GigFlow is a mini freelance marketplace platform where clients can post gigs and freelancers can apply by placing bids.
Clients can review bids and hire one freelancer, while others are automatically rejected.

This project demonstrates real-world backend logic, secure authentication, and clean frontend state handling.

📌 Features
🔐 Authentication

-User registration & login

-JWT authentication with HttpOnly cookies

-Protected routes (frontend + backend)

-Logout support

🧑‍💻 Gigs

-Create a gig (client)

-Browse open gigs

-Search gigs by title

-View gig details

💼 Bids

-Freelancers can place bids on gigs

-Prevent duplicate bids

-Prevent bidding on own gig

-Prevent bidding on assigned gigs

👑 Hiring Logic (Core Feature)

-Client can hire only one freelancer

-Selected bid → hired

-Other bids → rejected

-Gig status → assigned

-Race-condition safe logic

📊 Dashboards

-Client Dashboard

-View own gigs

-View bids for each gig

-Hire freelancers

F-reelancer Dashboard (My Applications)

View applied bids

-See status: Pending / Selected / Rejected



🛠 Tech Stack
Frontend

React (Vite)

Tailwind CSS

React Router

Axios

React Icons

Backend

Node.js

Express.js

MongoDB + Mongoose

JWT Authentication

Cookie-based auth


# ENV
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

NODE_ENV=development

# Backend
cd backend

npm install

npm run dev


# Frontend
cd frontend

npm install

npm run dev


Developer:Zaid Yargatti
Tech Stack: MERN


