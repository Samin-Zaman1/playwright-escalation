import { test, expect } from "@playwright/test";

test("should display API health check", async ({ request }) => {
  const response = await request.get(" http://localhost:4000/api/health");
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.status).toBe("ok");
});

test("student can log in and receive a token", async ({ request }) => {
  const response = await request.post("http://localhost:4000/api/auth/login", {
    data: {
      email: "alice.johnson@example.com",
      password: "Student@123",
    },
  });
  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body).toHaveProperty("token");
  expect(body.ok).toBe(true);
  expect(body.role).toBe("STUDENT");
});
test("Student should not be able to login with wrong password", async ({ request }) => {
    // BUG: wrong password returns 201 { ok: false } instead of 401
    test.fail();
  const response = await request.post("http://localhost:4000/api/auth/login", {
    data: {
      email: "alice.johnson@example.com",
      password: "WrongPassword@123",
    },
  });
  expect(response.status()).toBe(401);
  const body = await response.json();
  expect(body.ok).toBe(false);
  expect(body).not.toHaveProperty("token");
});