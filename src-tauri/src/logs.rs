use tauri::command;
use serde::Serialize;
use std::sync::Mutex;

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


