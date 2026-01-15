const mongoose = require("mongoose");

const app = require("./app");

const port = process.env.PORT || 3000;

mongoose
  .connect(process.env.DATABASE)
  .then(() => {
    console.log("Connected to the database.");

    app.listen(port, () => {
      console.log(`Server running on port ${port}...`);
    });
  })
  .catch((err) => console.log("DB connection error:", err));
