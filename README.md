# TripNova Travel

Prompt: Build a Professional Travel Agency Website – TRIPNOVA

Create a modern, responsive, and professional travel agency website named TravelNest using HTML, CSS, JavaScript, Node.js, and MongoDB. The project should be suitable for a fresher software developer portfolio and demonstrate strong frontend design, basic backend integration, and clean project organization.

The website should have a premium appearance while remaining simple to understand and maintain.

Theme

Modern travel agency

Blue and white color theme

Smooth scrolling

Attractive animations

Fully responsive (Desktop, Tablet, Mobile)

Clean UI

Professional icons

High-quality travel images

Home Page

Include:

Hero banner with travel background

Navigation bar

Search destination section

Popular destinations

Featured tour packages

Why Choose Us

Customer testimonials

Newsletter subscription

Footer with contact information

Destinations Page

Show destination cards including:

Goa

Manali

Kerala

Kashmir

Jaipur

Bali

Maldives

Dubai

Each card should display:

Destination image

Short description

Starting price

Duration

Rating

Explore button

Tour Packages

Create different package categories:

Family Tour

Honeymoon Package

Adventure Trip

Solo Travel

Weekend Getaway

Each package should contain:

Package image

Package title

Price

Number of days

Hotel included

Transport included

Food included

Book Now button

Hotel Booking

Display hotel cards with:

Hotel image

Hotel name

Location

Price per night

Room type

Star rating

Available rooms

Book Room button

Booking Page

Create a booking form containing:

Full Name

Email

Phone Number

Destination

Package

Number of Travellers

Travel Date

Special Request

Submit Booking

After clicking Submit Booking:

Validate all fields

Display a success message

Save booking details into MongoDB

Generate a Booking ID automatically.

Example:

Booking ID:
TN10245

Status:
Booking Request Submitted

Explore Page

Display:

Famous tourist attractions

Best time to visit

Local foods

Travel tips

Weather information

Gallery

Show beautiful travel images using:

Grid layout

Hover effects

Image zoom animation

About Us

Include:

Company introduction

Mission

Vision

Our Services

Contact Us

Include:

Contact form

Phone number

Email

Address

Google Maps location

Social media icons

AI Travel Assistant Chatbot

Add a floating chatbot icon in the bottom-right corner.

The chatbot should answer simple travel questions using predefined JavaScript responses.

Example questions:

"Best place for honeymoon?"

→ Bali and Maldives are great choices.

"Best place in summer?"

→ Manali and Kashmir.

"Cheapest package?"

→ Goa Weekend Package.

"Contact number?"

→ Display company phone number.

"Booking process?"

→ Explain how to book.

The chatbot should have:

Open/Close button

Simple chat interface

Typing animation

Auto-scroll

Welcome message

No external AI API is required.

Additional Features

Include:

Dark Mode toggle

Scroll-to-top button

Loading animation

Image slider

Search bar

Package filter by destination

Hover animations

Smooth transitions

Responsive navigation menu

Form validation

Success popup after booking

Backend

Use Node.js only to:

Connect to MongoDB

Store booking details

Retrieve booking information

Handle contact form submissions

Keep the backend simple and beginner-friendly.

Folder Structure

TravelNest/

├── index.html

├── about.html

├── destinations.html

├── packages.html

├── hotels.html

├── booking.html

├── contact.html

├── gallery.html

├── css/

├── js/

├── images/

├── server.js

├── database/

├── models/

├── package.json

Expected Result

The final website should look like a professional travel company website. Users should be able to browse destinations, explore tour packages, search hotels, submit booking requests, contact the company, and interact with a simple AI travel assistant chatbot. The project should be responsive, visually attractive, easy to navigate, and suitable for showcasing in a fresher software developer portfolio.

Tech Stack

HTML5

CSS3

JavaScript (ES6)

Node.js

MongoDB

Git & GitHub

Focus on clean code, responsive design, and beginner-friendly implementation while maintaining a professional appearance suitable for resume projects.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://tripnova-ai-companion.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5be400d2-0103-4afd-b946-d35cc9484c68).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
