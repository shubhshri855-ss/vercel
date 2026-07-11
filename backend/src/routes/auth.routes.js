let express = require("express");
const passport = require("passport");
let jwt = require("jsonwebtoken");

let router = express.Router();

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);

router.get(
  "/google/callback",
  (req, res, next) => {
    passport.authenticate("google", { session: false }, (err, user, info) => {
      console.log("[Auth Route] Google Auth Callback Hit", { err, user: user ? user.email : null, info });
      if (err) {
        console.error("[Auth Route] Passport Error:", err);
        const errMsg = encodeURIComponent(err.message || err.toString());
        return res.redirect(`http://localhost:5173/login?error=passport_error&message=${errMsg}`);
      }
      if (!user) {
        console.error("[Auth Route] No User found:", info);
        return res.redirect("http://localhost:5173/login?error=no_user");
      }
      req.user = user;
      next();
    })(req, res, next);
  },
  (req, res) => {
    let token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token);

    let userStr = encodeURIComponent(JSON.stringify({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }));

    return res.redirect(`http://localhost:5173/dashboard?token=${token}&user=${userStr}`);
  }
);

router.get(
  "/github",
  passport.authenticate("github", {
    scope: ["user:email"],
    session: false,
  })
);

router.get(
  "/github/callback",
  (req, res, next) => {
    passport.authenticate("github", { session: false }, (err, user, info) => {
      if (err) return res.redirect(`http://localhost:5173/login?error=passport_error`);
      if (!user) return res.redirect("http://localhost:5173/login?error=no_user");
      req.user = user;
      next();
    })(req, res, next);
  },
  (req, res) => {
    let token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.cookie("token", token);
    let userStr = encodeURIComponent(JSON.stringify({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }));
    return res.redirect(`http://localhost:5173/dashboard?token=${token}&user=${userStr}`);
  }
);

module.exports = router;