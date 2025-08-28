import { formIsValid } from './validators.js';

export function setupLogin() {
  const form = document.getElementById('login-form');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const emailHint = document.getElementById('email-hint');
  const passHint = document.getElementById('password-hint');
  const btn = document.getElementById('submit-btn');
  const status = document.getElementById('form-status');

  const setStatus = (msg, ok = false) => {
    status.textContent = msg;
    status.classList.toggle('shimmer', ok);
  };

  const validateLive = () => {
    const { emailErr, passErr } = formIsValid(form);
    emailHint.textContent = emailErr;
    passHint.textContent = passErr;
    return !(emailErr || passErr);
  };

  email.addEventListener('input', validateLive);
  password.addEventListener('input', validateLive);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateLive()) {
      setStatus('Corrija os campos para continuar.');
      return;
    }
    btn.classList.add('loading');
    setStatus('Verificando...');
    await fakeAuth(email.value, password.value)
      .then(() => {
        setStatus('Autenticado com sucesso!', true);
        explodeButton(btn);
        form.reset();
        emailHint.textContent = '';
        passHint.textContent = '';
      })
      .catch((err) => setStatus(err.message || 'Falha ao autenticar.'));
    btn.classList.remove('loading');
  });
}

function fakeAuth(email, password) {
  return new Promise((res, rej) => {
    const t = 1000 + Math.random() * 800;
    setTimeout(() => {
      if (email.toLowerCase().startsWith('demo') || password.toLowerCase() === 'demo123') res(true);
      else if (Math.random() > 0.25) res(true);
      else rej(new Error('Credenciais inválidas.'));
    }, t);
  });
}

function explodeButton(btn) {
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.style.position = 'absolute';
  ripple.style.inset = '0';
  ripple.style.borderRadius = 'inherit';
  ripple.style.pointerEvents = 'none';
  ripple.style.background = 'radial-gradient(120px 120px at 50% 50%, rgba(80,115,255,0.25), transparent 60%)';
  ripple.style.animation = 'btn-burst 700ms ease-out forwards';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

const style = document.createElement('style');
style.textContent = `
@keyframes btn-burst {
  0% { opacity: 1; transform: scale(0.92); }
  100% { opacity: 0; transform: scale(1.2); }
}`;
document.head.appendChild(style);