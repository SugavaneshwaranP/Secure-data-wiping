#[tauri::command]
pub fn get_notifications(db: State<Arc<Mutex<Connection>>>) -> Result<Vec<LogEntry>, String> {
    let conn = db.lock().unwrap();
    let logs = crate::db::get_logs(&conn).map_err(|e| e.to_string())?;
    let notifications = logs.into_iter().map(|(id, device, status, time, details)| LogEntry {
        id: id as u32,
        device,
        status,
        time,
        details,
    }).collect();
    Ok(notifications)
}
use rusqlite::Connection;
use tauri::State;
use std::sync::{Arc, Mutex};

#[tauri::command]
pub fn get_logs(db: State<Arc<Mutex<Connection>>>) -> Result<Vec<(i32, String, String, String, String)>, String> {
    let conn = db.lock().unwrap();
    crate::db::get_logs(&conn).map_err(|e| e.to_string())
}
use serde::Serialize;

#[derive(Serialize, Clone)]
pub struct LogEntry {
    pub id: u32,
    pub device: String,
    pub status: String,
    pub details: String,
    pub time: String,
}

// ✅ Define LogsStore so it exists
pub struct LogsStore {
    pub entries: Mutex<Vec<LogEntry>>,
}

impl LogsStore {
    pub fn new() -> Self {
        LogsStore {
            entries: Mutex::new(Vec::new()),
        }
    }

    pub fn get_entries(&self) -> Vec<LogEntry> {
        self.entries.lock().unwrap().clone()
    }

    pub fn add_entry(&self, entry: LogEntry) {
        self.entries.lock().unwrap().push(entry);
    }
}


