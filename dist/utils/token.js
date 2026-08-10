import jwt from "jsonwebtoken";
export function generateToken(userId, role, name) {
    return jwt.sign({
        userId,
        role,
        name
    }, "i am a girl , maybe i am a boy", {
        expiresIn: "1h",
    });
}
//# sourceMappingURL=token.js.map