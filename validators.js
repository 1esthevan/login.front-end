export function validateEmail(value) {
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
  return ok ? '' : 'Digite um e-mail válido.';
}

export function validatePassword(value) {
  const v = String(value);
  if (v.length < 6) return 'Mínimo de 6 caracteres.';
  const score =
    (/[A-Z]/.test(v) ? 1 : 0) +
    (/[a-z]/.test(v) ? 1 : 0) +
    (/\d/.test(v) ? 1 : 0) +
    (/[^\w\s]/.test(v) ? 1 : 0);
  return score >= 2 ? '' : 'Use letras e números para fortalecer.';
}

export function formIsValid(form) {
  const emailErr = validateEmail(form.email.value);
  const passErr = validatePassword(form.password.value);
  return { emailErr, passErr, ok: !emailErr && !passErr };
}

