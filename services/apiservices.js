import axios from 'axios';
const BASE_URL = 'https://jsonplaceholder.typicode.com';
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

export const fetchUsers = async () => {
  try {
    const response = await api.get('/users');
    
    const transformedUsers = response.data.map(user => ({
      id: user.id.toString(),
      name: user.name,
      email: user.email,
      password: '******', 
      website: user.website,
      phone: user.phone,
      company: user.company.name,
    }));
    
    return transformedUsers;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error('Failed to fetch users');
  }
};

export const createUser = async (userData) => {
  try {
    const response = await api.post('/users', {
      name: userData.name,
      email: userData.email,
      username: userData.name.toLowerCase().replace(/\s+/g, ''),
      phone: userData.phone || '000-000-0000',
      website: userData.website || 'example.com',
      company: {
        name: userData.company || 'Default Company'
      }
    });

    const newUser = {
      id: response.data.id?.toString() || Date.now().toString(),
      name: userData.name,
      email: userData.email,
      password: userData.password, 
    };
    
    return newUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw new Error('Failed to create user');
  }
};


export const getUserById = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}`);
    
    const transformedUser = {
      id: response.data.id.toString(),
      name: response.data.name,
      email: response.data.email,
      password: '******',
      website: response.data.website,
      phone: response.data.phone,
      company: response.data.company.name,
    };
    
    return transformedUser;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw new Error('Failed to fetch user');
  }
};


export const updateUser = async (userId, userData) => {
  try {
    const response = await api.put(`/users/${userId}`, {
      id: userId,
      name: userData.name,
      email: userData.email,
      username: userData.name.toLowerCase().replace(/\s+/g, ''),
    });
    
    return {
      id: response.data.id.toString(),
      name: response.data.name,
      email: response.data.email,
      password: userData.password,
    };
  } catch (error) {
    console.error('Error updating user:', error);
    throw new Error('Failed to update user');
  }
};

export const deleteUser = async (userId) => {
  try {
    await api.delete(`/users/${userId}`);
    return true;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw new Error('Failed to delete user');
  }
};

export const fetchPosts = async () => {
  try {
    const response = await api.get('/posts');
    return response.data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw new Error('Failed to fetch posts');
  }
};

export default api;