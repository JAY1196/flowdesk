/**
 * Simulated form submission for the FlowDesk portfolio demonstration.
 * Sends nothing, stores nothing, and logs nothing.
 * Replace the body with a fetch() call to wire a real backend endpoint.
 */
export async function submitForm() {
  await new Promise((resolve) => setTimeout(resolve, 800))
  return { ok: true }
}
