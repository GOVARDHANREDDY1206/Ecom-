import {User} from '../context/AuthContext';

interface LoginRequest {
  companyCode: string;
  username: string;
  password: string;
}
interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
}

// Simulated API call (structured like a real Axios/Fetch call, per assessment note).
export const loginApi = (data: LoginRequest): Promise<LoginResponse> =>
  new Promise(resolve => {
    setTimeout(() => {
      if (data.companyCode === 'CMP001' && data.username === 'gov@gmail.com' && data.password === '123456') {
        resolve({
          success: true,
          message: 'Login Successful',
          token: 'TOKEN_123456789',
          user: {id: 1, name: 'Govardhan Reddy', email: 'gov@gmail.com', companyCode: 'CMP001'},
        });
      } else {
        resolve({success: false, message: 'Invalid Company Code, Username or Password'});
      }
    }, 1200);
  });
