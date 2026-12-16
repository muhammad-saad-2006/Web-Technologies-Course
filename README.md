# Web Technologies Course Portfolio

A collection of practical labs, assignments and the midterm project completed for the Web Technologies course. The repository follows the progression from basic HTML and CSS to responsive interfaces, browser-side JavaScript, REST APIs, Express, EJS, MongoDB and session-based authentication.

**Student:** Muhammad Saad  
**Registration No.:** FA24-BCS-076  
**Reference storefront used in the e-commerce coursework:** [Allbirds](https://www.allbirds.com/)

---

## Course work at a glance

| Work | Main focus | Technologies |
|---|---|---|
| [Lab 1](./Lab1/) | Basic HTML pages: an introduction/profile page and a SneakPeak shoe-store layout | HTML, CSS |
| [Lab 2](./Lab2/) | Responsive navigation and product-card grid | HTML, CSS, Bootstrap |
| [Assignment 1](./assignment-1/) | Personal CV/resume webpage | HTML, CSS |
| [Assignment 2](./assignment-2/) | Responsive Allbirds-inspired homepage and static product detail page | HTML, CSS, Bootstrap 5, Bootstrap Icons |
| [Assignment 3](./assignment-3/) | Interactive Allbirds storefront with dynamic products, shopping cart and client-side checkout validation | HTML, CSS, JavaScript (ES6+), Fetch API, JSON, localStorage |
| [Lab 3](./lab-3/) | DOM manipulation and event handling exercises | HTML, CSS, JavaScript |
| [Lab 4](./lab-4/) | First Express API endpoint and browser-side API request | Node.js, Express, JavaScript Fetch API |
| [Midterm](./midterm/) | Interactive and responsive Allbirds-inspired storefront | HTML, CSS, Bootstrap 5, JavaScript |
| [Assignment 4](./assignment-4/) | Full-stack storefront with database-backed products, accounts, sessions and orders | Node.js, Express, EJS, MongoDB, Mongoose, bcryptjs, express-session, Fetch API |
| [Lab Work](./lab-work/) | Additional Express and EJS storefront practice | Node.js, Express, EJS |

---

## Repository structure

~~~text
Web-Technologies-Course/
|
|-- Lab1/                 # HTML introduction and static store exercises
|-- Lab2/                 # Responsive navbar and product grid
|
|-- assignment-1/         # Personal CV webpage
|-- assignment-2/         # Responsive Allbirds-inspired static storefront
|-- assignment-3/         # Browser-side interactive storefront
|-- assignment-4/         # Full-stack storefront with Express and MongoDB
|
|-- lab-3/                # DOM and event-handling exercises
|-- lab-4/                # First Express API endpoint
|-- lab-work/             # Additional Express + EJS practice
|
|-- midterm/              # Interactive Allbirds-inspired midterm project
~~~

Each assignment or lab is kept in its own directory. Some directories contain their own README, PDF report, screenshots or local package files. Open the relevant folder for its implementation and submission material.

---

## Labs

### Lab 1 — HTML foundations

[Open Lab 1](./Lab1/)

Contains introductory HTML exercises, including a personal/about-me page and a static SneakPeak online shoe-store layout. The work focuses on document structure, headings, sections, navigation, images, links and basic styling.

### Lab 2 — Responsive navbar and grid

[Open Lab 2](./Lab2/)

Builds a responsive shoe-store interface with a navigation bar and product grid. It practises responsive layout, Bootstrap grid behaviour, cards and adapting the page for different viewport sizes.

### Lab 3 — DOM and event handling

[Open Lab 3](./lab-3/)

Contains three standalone browser JavaScript exercises:

- **Quantity stepper:** handles increment and decrement interactions.
- **Live product search:** filters the displayed product list as the user types.
- **Email validation:** checks an email input and displays validation feedback.

Open **lab-3/index.html** to access the exercise links.

### Lab 4 — Your first API endpoint

[Open Lab 4](./lab-4/)

A small Node.js and Express exercise that exposes one endpoint:

- **GET /api/products** — returns a hardcoded array of six product objects as JSON.

The browser page calls the endpoint using **fetch()** and renders product cards. This lab uses a hardcoded array and does not connect to a database.

To run Lab 4:

~~~powershell
cd lab-4
npm install
npm start
~~~

Open **http://localhost:3002/** for the page or **http://localhost:3002/api/products** for the JSON response.

---

## Assignments

### Assignment 1 — Personal CV webpage

[Open Assignment 1](./assignment-1/)

A personal CV webpage presenting profile information, contact details, education, skills, projects and an about section using HTML and CSS.

### Assignment 2 — Responsive e-commerce website

[Open Assignment 2](./assignment-2/) · [Assignment 2 README](./assignment-2/README.md)

An Allbirds-inspired static storefront focused on page structure and responsive design. It contains a homepage/product listing page and a static product detail page. The project uses Bootstrap 5.3.3, custom CSS, Bootstrap Icons and Google Fonts.

The product interface is a front-end layout exercise; cart, checkout and purchasing actions are not connected to a backend in this assignment.

### Assignment 3 — Making it interactive

[Open Assignment 3](./assignment-3/) · [Assignment 3 README](./assignment-3/README.md)

Extends the Assignment 2 storefront with browser-side JavaScript:

- Loads the eight Best Sellers from **products.json** using the Fetch API.
- Renders product cards and displays product information based on the selected product ID.
- Supports adding products to a shopping cart, selecting sizes, changing quantities and removing items.
- Persists cart data in browser **localStorage**.
- Validates checkout delivery fields in the browser.

Assignment 3 is a browser-only implementation. It does not use Express, MongoDB, server-side accounts or real order processing.

### Assignment 4 — A real backend: API, database and login

[Open Assignment 4](./assignment-4/) · [Assignment 4 README](./assignment-4/README.md)

Extends the same Allbirds reference storefront used in Assignments 2 and 3. The frontend is migrated to EJS templates and integrated with a Node.js/Express backend and a local MongoDB database named **allbirds**.

Implemented functionality includes:

- Product, user and order Mongoose models.
- Product seeding and MongoDB-backed product API endpoints.
- Registration and login with bcrypt password hashing.
- Session-based authentication using **express-session**.
- Protected routes for authenticated users.
- Shopping bag and checkout integration with the order API.
- Server-side product, quantity, size and delivery validation.
- Server-side price lookup and order subtotal calculation.
- Orders linked to the authenticated user and saved in MongoDB.

**Important scope note:** The coursework checkout creates an order record in MongoDB. It does not integrate a payment gateway or arrange shipping and delivery.

#### Run Assignment 4 locally

Requirements: Node.js/npm and a running local MongoDB Community Server.

~~~powershell
cd assignment-4/server
npm install
Copy-Item .env.example .env
~~~

Generate a private session secret:

~~~powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
~~~

Add the generated value to **server/.env** as **SESSION_SECRET**. The local environment file should contain:

~~~env
PORT=3001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/allbirds
SESSION_SECRET=your-generated-private-secret
~~~

Keep **.env** private and do not commit it.

With MongoDB running, seed the initial products and start the application:

~~~powershell
npm run seed
npm run dev
~~~

Open [http://localhost:3001](http://localhost:3001). See the [Assignment 4 README](./assignment-4/README.md) for the complete page list, API reference, database design, setup notes and testing checklist.

---

## Midterm project

[Open Midterm](./midterm/) · [Midterm README](./midterm/README.md)

An interactive and responsive Allbirds-inspired storefront. Features include:

- Responsive homepage, navigation, hero and product sections.
- Category filtering.
- Live product search.
- Product price sorting.
- Product detail page.
- Responsive CSS Grid layout and product labels.

The midterm directory includes its project report PDF and screenshots.

---

## Additional practice

### Lab Work — Express and EJS

[Open Lab Work](./lab-work/)

A separate practice application using Node.js, Express and EJS templates. It contains EJS storefront and product views with public CSS and JavaScript assets. It is kept separate from the numbered labs and assignments.

---

## Technologies practised

| Category | Technologies |
|---|---|
| Page structure | HTML5, semantic HTML |
| Styling and layout | CSS3, responsive design, CSS Grid, Bootstrap 5 |
| Browser programming | JavaScript, ES6+, DOM manipulation, event handling |
| Browser data | JSON, Fetch API, localStorage |
| Server-side development | Node.js, Express |
| Templating | EJS |
| Database | MongoDB |
| Database modelling | Mongoose |
| Authentication | bcryptjs, express-session, signed HTTP-only cookies |
| Development tools | Visual Studio Code, npm, MongoDB Compass, Live Server |

---

## How to use this repository

1. Clone the repository:

   ~~~bash
   git clone https://github.com/muhammad-saad-2006/Web-Technologies-Course.git
   ~~~

2. Open the repository folder in Visual Studio Code.

3. Choose the assignment or lab directory you want to review.

4. Read that directory's README when available; it contains project-specific instructions and requirements.

5. Run commands from the relevant project directory. This repository does not use one shared root-level Node.js package.

For static HTML/CSS/JavaScript projects, use VS Code Live Server when the project needs to fetch local files such as JSON. For Node.js projects, install dependencies and start the server from that project's own directory.

---

## Reports and submission documents

PDF reports and evidence files are stored alongside their corresponding coursework where available. The main submission documents include:

- [Lab 1 report](./Lab1/lab1_Muhammad_Saad_FA24-BCS-076.pdf)
- [Lab 2 report](./Lab2/Lab2_Muhammad_Saad_FA24_BCS_076.pdf)
- [Assignment 1 CV PDF](./assignment-1/CV_Muhammad_Saad_FA24-BCS-076.pdf)
- [Assignment 2 report](./assignment-2/assignment-2_Muhammad_Saad_FA24_BCS_076.pdf)
- [Assignment 3 report](./assignment-3/assignment_3_Muhammad_Saad_FA24-BCS-076.pdf)
- [Lab 3 report](./lab-3/lab-3_Muhammad_Saad_FA24-BCS-076.pdf)
- [Lab 4 report](./lab-4/Lab_4_Muhammad_Saad_FA24_BCS_076.pdf)
- [Midterm report](./midterm/FA24-BCS-076-midterm.pdf)
- [Assignment 4 report](./assignment-4/Assignment_4_Muhammad_Saad_FA24_BCS_076.pdf)

---

## Author

**Muhammad Saad**  
Computer Science Student  
Registration No.: **FA24-BCS-076**

Coursework repository: [Web-Technologies-Course](https://github.com/muhammad-saad-2006/Web-Technologies-Course)
