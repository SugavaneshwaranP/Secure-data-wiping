// src/logs.rs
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

#[derive(Default)]
pub struct LogsStore {
    pub entries: Mutex<Vec<LogEntry>>,
}

#[command]
pub fn get_logs() -> Vec<LogEntry> {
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

// Dummy dashboard data
#[derive(Serialize)]
pub struct DashboardData {
    pub total_devices: u32,
    pub wiped: u32,
    pub pending: u32,
    pub failed: u32,
}

#[command]
pub fn get_dashboard_data() -> DashboardData {
    DashboardData {
        total_devices: 50,
        wiped: 30,
        pending: 15,
        failed: 5,
    }
}

// Dummy notifications
#[derive(Serialize)]
pub struct Notification {
    pub id: u32,
    pub message: String,
    pub time: String,
    pub read: bool,
}

#[command]
pub fn get_notifications() -> Vec<Notification> {
    vec![
        Notification {
            id: 1,
            message: "Device A wiped successfully".into(),
            time: "10:30 AM".into(),
            read: false,
        },
        Notification {
            id: 2,
            message: "Device B wipe started".into(),
            time: "10:32 AM".into(),
            read: false,
        },
    ]
}
