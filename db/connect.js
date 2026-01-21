const mongoose = require("mongoose");

// const connect =
//   "mongodb+srv://zonaplaction123_db_user:HpC2VH5Ct45-Vrg@nodejsexpresstutiorila.htzx4s0.mongodb.net/";

const connectDB = (URL) => {
  return mongoose.connect(URL, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false,
    useUnifiedTopology: true,
  });
};

module.exports = connectDB;
