
const adminMiddleware = (req, res, next) => {
    if (!req.admin || req.admin.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }

    next();
};

module.exports = adminMiddleware;
