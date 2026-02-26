import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs", {name:"Enter your name below:"});
});

app.post("/submit", calculateNameLetters);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

function calculateNameLetters(req, res){
  let fname = req.body.fName;
  let lname = req.body.lName;

  let totalChar = 0;
  let pretext = "Your name has ";
  totalChar = (fname + lname).length;
  console.log(totalChar);

  res.render("index.ejs", {name: pretext + totalChar + " letters"});
}