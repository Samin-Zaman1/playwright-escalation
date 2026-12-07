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
  const response = await request.post("http://localhost:4000/api/auth/login", {
    data: {
      email: "alice.johnson@example.com",
      password: "WrongPassword@123",
    },
  });
  const body = await response.json();
  expect(body.message).toBe("Invalid credentials");
  expect(body).not.toHaveProperty("token");
  expect(response.status()).toBe(401);

});

test("student can view upcoming schedule", async ({ request }) => {
  const loginResponse = await request.post("http://localhost:4000/api/auth/login", {
    data: {
      email: "alice.johnson@example.com",
      password: "Student@123",
    },
  });
  const loginBody = await loginResponse.json();
  expect(loginResponse.status()).toBe(201);
  const token = loginBody.token;
  expect(token).toBeDefined();
  const scheduleResponse = await request.get("http://localhost:4000/api/student/schedule/upcoming", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  expect(scheduleResponse.status()).toBe(200);
  const scheduleBody = await scheduleResponse.json();
  expect(Array.isArray(scheduleBody)).toBe(true);
  expect(scheduleBody.length).toBeLessThanOrEqual(10);
});
test("student should not be able to view upcoming schedule with invalid token", async ({ request }) => {
  const scheduleResponse = await request.get("http://localhost:4000/api/student/schedule/upcoming", {
    headers: {
      Authorization: `Bearer invalid-token`,
    },
  });
  expect(scheduleResponse.status()).toBe(401);
});
