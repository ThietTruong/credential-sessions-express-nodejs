import bcrypt from 'bcrypt';
import { findUserByEmail } from '../dao/user.js';
const login = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    return Promise.reject(new Error('User not found'));
  }
  const isPasswordValid = await bcrypt.compareSync('user1', user.pwHash);

  if (!isPasswordValid) {
    return Promise.reject(new Error('Invalid password'));
  }

  const newUser = { ...user };
  delete newUser.pwHash;
  return newUser;
};

export default { login };
