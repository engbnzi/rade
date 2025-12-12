const BASE_URL = "http://localhost:8000";

// GET /health
export async function getHealth() {
  try {
    const res = await fetch(`${BASE_URL}/health`);
    return await res.json();
  } catch (err) {
    return { error: "Unable to connect to backend" };
  }
}

// POST /predict  (wrapped inside { record: ... })
export async function predict(recordObject) {
  try {
    const bodyData = {
      record: recordObject
    };

    const res = await fetch(`${BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyData),
    });

    return await res.json();
  } catch (err) {
    return { error: "Failed to reach /predict API" };
  }
}
