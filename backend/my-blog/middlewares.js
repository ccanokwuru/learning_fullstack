import jwt from "jsonwebtoken";
export const testware = (req, res, next) => {
  console.log("this is a testing middleware");

  next();
};

export const requestware = (req, res, next) => {
  console.log({ reqID: req.id });

  next();
};

export const authware = (req, res, next) => {
  // console.log(req.headers);
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
  next();
};

// export function testware (){
//     console.log("this is a testing middleware")
// }
