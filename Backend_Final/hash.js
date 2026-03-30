// hash.js
import bcrypt from "bcrypt";

const run = async () => {
  const hash = await bcrypt.hash("medimedi", 10);
  console.log(hash);
};

run();
