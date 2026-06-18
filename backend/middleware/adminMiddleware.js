const admin = (req, res, next) => {

    if (

        req.user &&

        req.user.role === "ADMIN"

    ) {

        next();

    }

    else {

        res.status(403).json({

            message: "Admin Access Denied"

        });

    }

};

module.exports = admin;