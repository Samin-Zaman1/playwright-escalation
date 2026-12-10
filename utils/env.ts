function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
  throw new Error(`Missing env var: ${name}. Did you create .env?`);
}
return value;
}
export const env = {
  studentEmail: requireEnv('STUDENT_EMAIL'),
  studentPassword: requireEnv('STUDENT_PASSWORD'),
  sauceUsername: requireEnv('SAUCE_USERNAME'),
  saucePassword: requireEnv('SAUCE_PASSWORD')
};