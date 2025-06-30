import readline from 'readline';
import axios from 'axios';
import { io } from 'socket.io-client';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const socket = io('http://localhost:5000');

let username = '';

const askQuestion = (question) => {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
};

const signup = async () => {
  console.log('-----------------Signup Page------------------------');
  const usernameInput = await askQuestion('Enter username: ');
  const passwordInput = await askQuestion('Enter password: ');
  try {
    const response = await axios.post('http://localhost:5000/signup', {
      username: usernameInput,
      password: passwordInput,
    });
    console.log(response.data.message);
    login();
  } catch (error) {
    console.error(error.response.data.message);
    signup();
  }
};

const login = async () => {
  console.log('-----------------Login Page------------------------');
  const usernameInput = await askQuestion('Enter username to login: ');
  const passwordInput = await askQuestion('Enter your password: ');
  try {
    const response = await axios.post('http://localhost:5000/login', {
      username: usernameInput,
      password: passwordInput,
    });
    console.log(response.data.message);
    username = usernameInput;

    // Fetch previous messages
    console.log('-----------------Chat History Start------------------------');
    const messagesResponse = await axios.get('http://localhost:5000/messages');
    messagesResponse.data.forEach((msg) => {
      console.log(`${msg.username}: ${msg.text}`);
    });
    console.log('----------------- Chat History End ------------------------');
    chat();
  } catch (error) {
    console.error(error.response.data.message);
    login();
  }
};

const chat = () => {
  console.log('----------------- Welcome to Chat Room ------------------------');
  console.log('You are now in the chat. Type your message:');
  socket.on('receiveMessage', (message) => {
    console.log(`${message.username}: ${message.text}`);
  });

  rl.on('line', (input) => {
    if (input.toLowerCase() === 'logout') {
      logout();
    } else {
      socket.emit('sendMessage', { username, text: input });
    }
  });
};

const logout = async () => {
  try {
    const response = await axios.post('http://localhost:5000/logout', {
      username,
    });
    console.log(response.data.message);
    console.log('----------------- Logout Successful ------------------------')
    rl.close();
    process.exit(0);
  } catch (error) {
    console.error(error.response.data.message);
  }
};

const main = async () => {
  const action = await askQuestion('Do you want to signup or login? (signup/login)');
  if (action === 'signup') {
    signup();
  } else if (action === 'login') {
    login();
  } else {
    console.log('Invalid option');
    main();
  }
};

main();