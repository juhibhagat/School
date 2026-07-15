const validateTeacher = (req, res, next) => {
  const {
    teacherId,
    firstName,
    email,
    phone,
    password,
  } = req.body;

  if (!teacherId) {
    return res.status(400).json({
      success: false,
      message: "Teacher ID is required.",
    });
  }

  if (!firstName) {
    return res.status(400).json({
      success: false,
      message: "First Name is required.",
    });
  }

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email is required.",
    });
  }

  if (!phone) {
    return res.status(400).json({
      success: false,
      message: "Phone Number is required.",
    });
  }

  if (!password) {
    return res.status(400).json({
      success: false,
      message: "Password is required.",
    });
  }

  next();
};

module.exports = validateTeacher;