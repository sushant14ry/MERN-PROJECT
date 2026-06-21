import passport from "passport";
import GoogleAuth from "passport-google-oauth20";
import dotenv from "dotenv";
dotenv.config();

var GoogleStrategy = GoogleAuth.Strategy;

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL,
    },
    function (accessToken, refreshToken, profile, cb) {
      console.log(profile);
      return cb(null, profile);
    }
  )
);

// User Profile Serialize or Deserialize
// Get User all Information
passport.serializeUser(function (user, done) {
  done(null, user);
});

// Not to Save Database
passport.deserializeUser(function (user, done) {
  done(null, user);
});
