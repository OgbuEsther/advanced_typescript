export const validateUser = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);
    // result.error.issues[0].message
    if (!result.success) {
        return res.status(400).json({
            message: result.error || "VALIDATION FAILED!",
        });
    }
    next();
};
//# sourceMappingURL=validate.js.map