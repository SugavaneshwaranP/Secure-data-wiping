use tauri::command;
use serde::Serialize;

#[derive(Serialize)]
pub struct Device {
    pub model: String,
    pub serial: String,
}

#[command]
pub fn list_devices() -> Vec<Device> {
    vec![
        Device { model: "Dell XPS 13".into(), serial: "ABC12345".into() },
        Device { model: "MacBook Pro".into(), serial: "XYZ67890".into() },
    ]
}
