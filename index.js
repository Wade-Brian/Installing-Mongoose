// index.js

// 1️⃣ Import mongoose and dotenv
const mongoose = require('mongoose');
require('dotenv').config();

// 2️⃣ Connect to MongoDB using the link in .env
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.log("❌ Connection Error:", err));

// 3️⃣ Create the Person Schema (structure of our data)
const personSchema = new mongoose.Schema({
    name: { type: String, required: true }, // required field
    age: Number,
    favoriteFoods: [String] // array of strings
});

// 4️⃣ Create a Model from the Schema
const Person = mongoose.model('Person', personSchema);

// 5️⃣ Create and Save a Single Person
const createAndSavePerson = (done) => {
    const person = new Person({
        name: "Brian",
        age: 25,
        favoriteFoods: ["pizza", "burger", "rice"]
    });

    person.save((err, data) => {
        if (err) return console.error(err);
        console.log("✅ Person Saved:", data);
        done(null, data);
    });
};

// 6️⃣ Create Many People at Once
const arrayOfPeople = [
    { name: "Mary", age: 20, favoriteFoods: ["burritos", "salad"] },
    { name: "John", age: 30, favoriteFoods: ["pasta", "steak"] },
    { name: "Alice", age: 22, favoriteFoods: ["burritos", "cake"] }
];

const createManyPeople = (done) => {
    Person.create(arrayOfPeople, (err, people) => {
        if (err) return console.error(err);
        console.log("✅ Many People Created:", people);
        done(null, people);
    });
};

// 7️⃣ Find People by Name
const findPeopleByName = (personName, done) => {
    Person.find({ name: personName }, (err, data) => {
        if (err) return console.error(err);
        console.log(`✅ People named ${personName}:`, data);
        done(null, data);
    });
};

// 8️⃣ Find One by Favorite Food
const findOneByFood = (food, done) => {
    Person.findOne({ favoriteFoods: food }, (err, data) => {
        if (err) return console.error(err);
        console.log(`✅ Person who likes ${food}:`, data);
        done(null, data);
    });
};

// 9️⃣ Find by ID
const findPersonById = (personId, done) => {
    Person.findById(personId, (err, data) => {
        if (err) return console.error(err);
        console.log("✅ Found by ID:", data);
        done(null, data);
    });
};

// 🔟 Classic Update (Find, Edit, Save)
const findEditThenSave = (personId, done) => {
    const foodToAdd = "hamburger";

    Person.findById(personId, (err, person) => {
        if (err) return console.error(err);

        person.favoriteFoods.push(foodToAdd); // add new food

        person.save((err, updatedPerson) => {
            if (err) return console.error(err);
            console.log("✅ Updated Person:", updatedPerson);
            done(null, updatedPerson);
        });
    });
};

// 1️⃣1️⃣ Update Using findOneAndUpdate
const findAndUpdate = (personName, done) => {
    const ageToSet = 20;

    Person.findOneAndUpdate(
        { name: personName },
        { age: ageToSet },
        { new: true }, // return updated doc
        (err, updatedPerson) => {
            if (err) return console.error(err);
            console.log("✅ Age Updated:", updatedPerson);
            done(null, updatedPerson);
        }
    );
};

// 1️⃣2️⃣ Delete One Person by ID
const removeById = (personId, done) => {
    Person.findByIdAndRemove(personId, (err, removedPerson) => {
        if (err) return console.error(err);
        console.log("🗑️ Person Deleted:", removedPerson);
        done(null, removedPerson);
    });
};

// 1️⃣3️⃣ Delete Many People named "Mary"
const removeManyPeople = (done) => {
    Person.remove({ name: "Mary" }, (err, result) => {
        if (err) return console.error(err);
        console.log("🗑️ All Marys Deleted:", result);
        done(null, result);
    });
};

// 1️⃣4️⃣ Chain Query Helpers (Find, Sort, Limit, Select)
const queryChain = (done) => {
    const foodToSearch = "burritos";

    Person.find({ favoriteFoods: foodToSearch })
        .sort("name")        // sort alphabetically by name
        .limit(2)            // only 2 results
        .select("-age")      // hide age field
        .exec((err, data) => {
            if (err) return console.error(err);
            console.log("✅ People who like burritos:", data);
            done(null, data);
        });
};

// ---------------- RUN FUNCTIONS FOR TESTING ----------------
// Uncomment one by one to test each part

// createAndSavePerson(console.log);
// createManyPeople(console.log);
// findPeopleByName("Mary", console.log);
// findOneByFood("burritos", console.log);
// findPersonById("PUT_PERSON_ID_HERE", console.log);
// findEditThenSave("PUT_PERSON_ID_HERE", console.log);
// findAndUpdate("John", console.log);
// removeById("PUT_PERSON_ID_HERE", console.log);
// removeManyPeople(console.log);
// queryChain(console.log);
