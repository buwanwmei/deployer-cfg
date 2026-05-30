require("dotenv").config();
const { ethers } = require("ethers");
const w = new ethers.Wallet(process.env.PRIVATE_KEY);
console.log("deployer", w.address);
