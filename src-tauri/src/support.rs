// src/support.rs
use serde::{Serialize, Deserialize};
use std::sync::Mutex;
use tauri::State;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SupportMessage {
    pub name: String,
    pub email: String,
    pub message: String,
}

// Shared state for storing messages in memory
#[derive(Default)]
pub struct SupportStore {
    pub messages: Mutex<Vec<SupportMessage>>,
}

// Tauri command to submit a support message
#[tauri::command]
pub fn submit_support(
    msg: SupportMessage,
    state: State<SupportStore>,
) -> Result<String, String> {
    let mut messages = state.messages.lock().unwrap();
    messages.push(msg);
    Ok("Message received. Our support team will contact you soon.".into())
}

// Optional: retrieve all messages (admin panel)
#[tauri::command]
pub fn get_support_messages(
    state: State<SupportStore>,
) -> Result<Vec<SupportMessage>, String> {
    let messages = state.messages.lock().unwrap();
    Ok(messages.clone())
}
