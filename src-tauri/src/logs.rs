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

#[command]
pub fn get_logs(state: tauri::State<LogsStore>) -> Vec<LogEntry> {
    // For now just return dummy logs
    vec![
        LogEntry {
            id: 1,
            device: "Device A".into(),
            status: "Completed".into(),
            details: "Wipe completed successfully".into(),
            time: "10:30 AM".into(),
        },
        LogEntry {
            id: 2,
            device: "Device B".into(),
            status: "In Progress".into(),
            details: "Wiping in progress".into(),
            time: "10:32 AM".into(),
        },
        LogEntry {
            id: 3,
            device: "Device C".into(),
            status: "Failed".into(),
            details: "Wipe failed due to error".into(),
            time: "10:35 AM".into(),
        },
    ]
}
