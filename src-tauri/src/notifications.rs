use serde::Serialize;
use std::sync::{Arc, Mutex};
use tauri::State;

#[derive(Serialize, Clone)]
pub struct Notification {
    pub id: u64,
    pub r#type: String,
    pub title: String,
    pub message: String,
    pub time: String,
}

#[derive(Default)]
pub struct NotificationStore {
    pub items: Mutex<Vec<Notification>>,
}

#[tauri::command]
pub fn get_notifications(store: State<Arc<NotificationStore>>) -> Result<Vec<Notification>, String> {
    let notifications = store.items.lock().unwrap();
    Ok(notifications.clone())
}

#[tauri::command]
pub fn push_notification(
    store: State<Arc<NotificationStore>>,
    r#type: String,
    title: String,
    message: String,
) -> Result<(), String> {
    let mut notifications = store.items.lock().unwrap();
    let notification = Notification {
        id: chrono::Utc::now().timestamp_millis() as u64,
        r#type,
        title,
        message,
        time: chrono::Utc::now().format("%H:%M:%S").to_string(),
    };
    notifications.insert(0, notification);
    Ok(())
}
