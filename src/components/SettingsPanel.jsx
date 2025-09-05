import { invoke } from "@tauri-apps/api/tauri";

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await invoke("submit_support", { msg: form }); // send form to backend
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  } catch (err) {
    console.error("Failed to send support message:", err);
  }
};
