import { currentUser, setCurrentUser, users, saveUsers } from './state.js';
import { showHome } from './pages.js';
import { showToast } from './toast.js';

let loginModalInst = null;

export function openLoginModal() {
  switchToLogin();
  loginModalInst = new bootstrap.Modal('#loginModal');
  loginModalInst.show();
}

export function closeLoginModal() {
  loginModalInst?.hide();
}

export function switchToLogin() {
  $('#loginForm').show();
  $('#registerForm').hide();
  clearAuthErrors();
}

export function switchToRegister() {
  $('#loginForm').hide();
  $('#registerForm').show();
  clearAuthErrors();
}

function clearAuthErrors() {
  $('#loginError, #registerError').hide().text('');
}

function showAuthError(id, msg) {
  $(`#${id}`).text(msg).show();
}

export function togglePwd(inputId, iconId) {
  const input = $(`#${inputId}`);
  const icon = $(`#${iconId}`);
  if (input.attr('type') === 'password') {
    input.attr('type', 'text');
    icon.removeClass('bi-eye-slash').addClass('bi-eye');
  } else {
    input.attr('type', 'password');
    icon.removeClass('bi-eye').addClass('bi-eye-slash');
  }
}

export function loginUser() {
  const email = $('#loginEmail').val().trim();
  const password = $('#loginPassword').val().trim();

  if (!email || !password) {
    showAuthError('loginError', 'Please enter both email/mobile and password.');
    return;
  }

  if (email === 'admin@flipkart.com' && password === 'admin123') {
    setLoggedIn({ name: 'Admin', email });
    return;
  }

  const found = users.find(u => (u.email === email || u.mobile === email) && u.password === password);
  if (!found) {
    showAuthError('loginError', 'Invalid credentials. Please check and try again.');
    return;
  }

  setLoggedIn(found);
}

export function registerUser() {
  const name = $('#regName').val().trim();
  const email = $('#regEmail').val().trim();
  const mobile = $('#regMobile').val().trim();
  const password = $('#regPassword').val().trim();

  if (!name || !email || !mobile || !password) {
    showAuthError('registerError', 'All fields are required.');
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    showAuthError('registerError', 'Enter a valid email address.');
    return;
  }
  if (!/^\d{10}$/.test(mobile)) {
    showAuthError('registerError', 'Mobile number must be 10 digits.');
    return;
  }
  if (password.length < 6) {
    showAuthError('registerError', 'Password must be at least 6 characters.');
    return;
  }
  if (users.find(u => u.email === email)) {
    showAuthError('registerError', 'An account with this email already exists.');
    return;
  }

  const newUser = { name, email, mobile, password };
  users.push(newUser);
  saveUsers();
  setLoggedIn(newUser);
}

export function guestLogin() {
  setLoggedIn({ name: 'Guest', email: 'guest' });
}

function setLoggedIn(user) {
  setCurrentUser(user);
  localStorage.setItem('fk_current_user', JSON.stringify(user));
  closeLoginModal();
  updateNavForUser();
  showToast('success', `Welcome, ${user.name}!`);
}

export function logoutUser() {
  setCurrentUser(null);
  localStorage.removeItem('fk_current_user');
  updateNavForUser();
  showHome();
  showToast('info', 'You have been logged out.');
}

export function restoreUserSession() {
  if (currentUser) updateNavForUser();
}

function updateNavForUser() {
  if (currentUser) {
    $('#loginNavBtn').hide();
    $('#userDropdown').show();
    const firstName = currentUser.name.split(' ')[0];
    $('#userNameNav').text(firstName);
  } else {
    $('#loginNavBtn').show();
    $('#userDropdown').hide();
    $('#userDropdownMenu').hide();
  }
}

export function toggleUserMenu() {
  $('#userDropdownMenu').toggle();
}
