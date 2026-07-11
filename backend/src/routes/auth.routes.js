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
        const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
        if (err) {
          const errMsg = encodeURIComponent(err.message || err.toString());
          return res.redirect(`${frontendUrl}/login?error=passport_error&message=${errMsg}`);
        }
        if (!user) return res.redirect(`${frontendUrl}/login?error=no_user`);
        req.user = user;
        next();
      })(req, res, next);
    },
    (req, res) => {
      const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
      let token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
      res.cookie("token", token);
      let userStr = encodeURIComponent(JSON.stringify({ id: req.user._id, name: req.user.name, email: req.user.email }));
      return res.redirect(`${frontendUrl}/dashboard?token=${token}&user=${userStr}`);
    }
  );
  
  router.get(
    "/github",
    passport.authenticate("github", { scope: ["user:email", "repo", "read:user"], session: false })
  );
  
  router.get(
    "/github/callback",
    (req, res, next) => {
      passport.authenticate("github", { session: false }, (err, user, info) => {
        const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
        if (err) return res.redirect(`${frontendUrl}/login?error=passport_error`);
        if (!user) return res.redirect(`${frontendUrl}/login?error=no_user`);
        req.user = user;
        next();
      })(req, res, next);
    },
    (req, res) => {
      const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
      let token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
      res.cookie("token", token);
      let userStr = encodeURIComponent(JSON.stringify({ id: req.user._id, name: req.user.name, email: req.user.email }));
      return res.redirect(`${frontendUrl}/dashboard?token=${token}&user=${userStr}`);
    }
  );

module.exports = router;