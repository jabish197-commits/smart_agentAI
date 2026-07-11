// ==========================================
// Admin Authorization Middleware
// ==========================================

const adminMiddleware = (req, res, next) => {

    try {
console.log("Admin Middleware req.user:", req.user);
        // Check authentication
        if (!req.user) {

            return res.status(401).json({

                success: false,

                message: "Unauthorized. Please login first."

            });

        }

        // Check admin role
       if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin access only."
        });
    }

    next();

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

export default adminMiddleware;