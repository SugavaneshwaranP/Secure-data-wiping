use tauri::command;
use serde::Serialize;
use std::sync::Mutex;

#[derive(Serialize, Clone)]
pub struct Device {
    pub id: u64,
    pub name: String,
    pub r#type: String,
    pub status: String,
}

pub struct DeviceStore {
    pub devices: Mutex<Vec<Device>>,
}

impl DeviceStore {
    pub fn new() -> Self {
        Self {
            devices: Mutex::new(vec![
                Device { id: 1, name: "Dell XPS 13".into(), r#type: "Laptop".into(), status: "Wiped".into() },
                Device { id: 2, name: "MacBook Pro".into(), r#type: "Laptop".into(), status: "In Progress".into() },
                Device { id: 3, name: "iPhone 14".into(), r#type: "Smartphone".into(), status: "Failed".into() },
            ]),
        }
    }
}

#[command]
pub fn list_devices(state: tauri::State<DeviceStore>) -> Vec<Device> {
    let devices = state.devices.lock().unwrap();
    devices.clone()
}
