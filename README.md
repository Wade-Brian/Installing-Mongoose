# 🧩 Mongoose Checkpoint Project

This project demonstrates how to connect a Node.js application to a **MongoDB Atlas** database using **Mongoose**, perform CRUD (Create, Read, Update, Delete) operations, and manage environment variables securely using **dotenv**.

---

## 📘 Project Overview

This project was built as a learning exercise to understand how to:
- Set up a MongoDB Atlas cluster.
- Connect to the database using Mongoose.
- Define schemas and models.
- Perform CRUD operations.
- Use environment variables for secure configuration.

---

## 🛠️ Technologies Used

- **Node.js** – Runtime environment for JavaScript
- **Mongoose** – ODM library for MongoDB
- **MongoDB Atlas** – Cloud-hosted MongoDB database
- **dotenv** – Environment variable management

---

## 📂 Folder Structure

mongoose-checkpoint/
│
├── index.js # Main application file
├── .env # Environment variables (not pushed to GitHub)
├── package.json # Project metadata and dependencies
├── node_modules/ # Installed packages (ignored)
└── .gitignore # Prevents sensitive files from being pushed

yaml
Copy code

---

## ⚙️ Setup Instructions

Follow these steps to run the project locally:

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/mongoose-checkpoint.git
2️⃣ Navigate into the project folder
bash
Copy code
cd mongoose-checkpoint
3️⃣ Install dependencies
bash
Copy code
npm install
4️⃣ Configure environment variables
Create a .env file in the project root and add your MongoDB connection string:

ini
Copy code
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.kwg8mgc.mongodb.net/wadeDB?retryWrites=true&w=majority
5️⃣ Run the app
bash
Copy code
node index.js
If the connection is successful, you’ll see:

Copy code
✅ MongoDB Connected Successfully
🧮 CRUD Operations Included
Operation	Function	Description
Create	createAndSavePerson()	Adds a single new person
Create Many	createManyPeople()	Adds multiple people at once
Read	findPeopleByName()	Finds people by name
Read One	findOneByFood()	Finds one person by favorite food
Update	findEditThenSave() / findAndUpdate()	Updates an existing record
Delete	removeById() / removeManyPeople()	Removes a record or multiple records
Query	queryChain()	Performs chained queries with filters, limits, and sorting

🚫 Security Notes
Never expose your MongoDB credentials publicly.

Always include .env and node_modules in your .gitignore file:

bash
Copy code
node_modules/
.env
🧑‍💻 Author
Brian Okech Wade
📍 Nairobi, Kenya
💼 Project Type: MERN Stack Learning (MongoDB + Mongoose)
