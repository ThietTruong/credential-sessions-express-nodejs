import authService from '../services/auth.js';
export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: 'Email and password are required',
    });
  }

  try {
    const user = await authService.login(email, password);
    req.session.user = {
      id: user.id,
      email: user.email,
      roles: user.roles,
    };
    res.status(200).json({
      message: 'Login successful',
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Login failed',
      error: error.message,
    });
  }
};
