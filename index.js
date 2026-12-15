import express from "express";
const app = express();

const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  try {
    return res.status(200).json("Welcome to the Main Home Route and this is V2");
  } catch (error) {
    console.error(error);
    return res.status(500).json("Internal Server Error");
  }
});

app.get("/health", (req, res) => {
  try {
    return res.status(200).json({ Message: "The Server is Healthy V2" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ Message: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(`Server Started on port : ${port}`);
});
