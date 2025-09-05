import bcrypt from 'bcrypt';
const users = {
  'user1.email@gmail.com': {
    pwHash: bcrypt.hashSync('user1', 10),
    roles: ['admin', 'user'],
    id: 'a2c3c791-0b51-4db3-baef-1d97646cb2fd',
  },
  'user2.email@gmail.com': {
    pwHash: bcrypt.hashSync('user2', 10),
    roles: ['user'],
    id: '34651d53-c733-4154-9989-1756e97512b3',
  },
  'user3.email@gmail.com': {
    pwHash: bcrypt.hashSync('user3', 10),
    roles: ['user'],
    id: '523b033b-b46e-4043-873c-a6545286765d',
  },
  'user4.email@gmail.com': {
    pwHash: bcrypt.hashSync('user4', 10),
    roles: ['user'],
    id: '28249810-d775-4218-85b0-799667759088',
  },
  'user5.email@gmail.com': {
    pwHash: bcrypt.hashSync('user5', 10),
    roles: ['user'],
    id: '89c17740-d7a3-467a-a282-7074788c1022',
  },
};

export async function findUserByEmail(email) {
  const user = await users[email];

  console.log('🚀 ~ findUserByEmail ~ user:', user);

  if (!user) {
    return Promise.reject(new Error('User not found'));
  }

  // Return a copy of the user object to prevent mutations
  return user;
}
