const admin = (req, res, next) => {

    if (req.user && req.user.role === "ADMIN") {

        next();

    } else {

        return res.status(403).json({

            message: "Access Denied. Admin Only."

        });

    }

};

module.exports = admin;