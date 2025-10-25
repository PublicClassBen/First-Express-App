import express from "express";
import { mean, median, mode } from './MMM.js';
const app = express();

app.get("/mean", (req, res) => {
  if(!req.query.nums)
    return res.status(400).send(`no nums specified.`);

  const stringNums = req.query.nums.split(",");
  const nums = stringNums.map(Number);
  //check
  nums.forEach((num, i) => {
    if (Number.isNaN(num))
      return res.status(400).send(`${stringNums[i]} is not a number..`);
  });

  res.send({
    operation: "mean",
    value: mean(nums),
  });
});
app.get("/median", (req, res) => {
  if(!req.query.nums)
    return res.status(400).send(`no nums specified.`);
  const stringNums = req.query.nums.split(",");
  const nums = stringNums.map(Number);
  //check
  nums.forEach((num, i) => {
    if (Number.isNaN(num))
      return res.status(400).send(`${stringNums[i]} is not a number..`);
  });
  res.send({
    operation: "median",
    value: median(nums),
  });
});
app.get("/mode", (req, res) => {
  if(!req.query.nums)
    res.status(400).send(`no nums specified.`);
  const stringNums = req.query.nums.split(",");
  const nums = stringNums.map(Number);
  nums.forEach((num, i) => {
    if (Number.isNaN(num))
      return res.status(400).send(`${stringNums[i]} is not a number..`);
  });
  res.send({
    operation: "mode",
    value: mode(nums),
  });
});

app.listen(3000, () => {
  console.log("listening on port 3000");
});
