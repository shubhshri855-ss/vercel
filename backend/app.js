require("dotenv").config();
let express = require("express");
const passport = require("passport");
let cors = require("cors");
let cookiesParser = require("cookie-parser");
var GoogleStrategy = require("passport-google-oauth20").Strategy;
var GitHubStrategy = require("passport-github2").Strategy;
let authRoutes = require("./src/routes/auth.routes");
let projectRoutes = require("./src/routes/project.routes");
const UserModel = require("./src/models/user.model");

let app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookiesParser());
app.use(passport.initialize());

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      callbackURL: process.env.CLIENT_CALLBACKURL || "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, cb) => {
      try {
        let email = profile.emails?.[0]?.value || "";
        let name = profile.name?.givenName || profile.displayName || "Unknown User";

        if (!email) {
          console.error("No email found in Google profile");
          return cb(new Error("No email found in Google profile"));
        }

        let isExisted = await UserModel.findOne({ email });

        if (isExisted) return cb(null, isExisted);

        let newUser = await UserModel.create({
          name,
          email,
          provider: profile.provider,
          provider_id: profile.id,
        });

        return cb(null, newUser);
      } catch (error) {
        console.error("Google Auth Error:", error);
        return cb(error);
      }
    }
  )
);

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID || 'dummy_client_id',
      clientSecret: process.env.GITHUB_CLIENT_SECRET || 'dummy_client_secret',
      callbackURL: process.env.GITHUB_CALLBACKURL || "http://localhost:3000/api/auth/github/callback"
    },
    async (accessToken, refreshToken, profile, cb) => {
      try {
        let email = profile.emails?.[0]?.value || profile.username + "@github.com";
        let name = profile.displayName || profile.username || "GitHub User";

        let isExisted = await UserModel.findOne({ email });
        if (isExisted) {
          isExisted.githubAccessToken = accessToken;
          await isExisted.save();
          return cb(null, isExisted);
        }

        let newUser = await UserModel.create({
          name,
          email,
          provider: 'github',
          provider_id: profile.id,
          githubAccessToken: accessToken,
        });

        return cb(null, newUser);
      } catch (error) {
        console.error("GitHub Auth Error:", error);
        return cb(error);
      }
    }
  )
);
 
app.get("/", (req, res) => {
  res.send("tumse na ho paega");
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

module.exports = app;