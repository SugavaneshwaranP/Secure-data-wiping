use serde::Serialize;

#[derive(Serialize)]
pub struct Device {
    pub name: String,
    pub r#type: String,
    pub capacity: u64,
    pub serial: String,
    pub model: String,
    pub health: String,
    pub fw: Option<String>,
}

#[tauri::command]
pub fn list_devices() -> Result<Vec<Device>, String> {
    // ⚡ TODO: Replace with real device scan logic (WMI, lsblk, etc.)
    Ok(vec![
        Device {
            name: "SSD 1".into(),
            r#type: "SSD".into(),
            capacity: 512,
            serial: "ABC123".into(),
            model: "Samsung EVO".into(),
            health: "Good".into(),
            fw: Some("1.0.3".into()),
        },
        Device {
            name: "HDD Backup".into(),
            r#type: "HDD".into(),
            capacity: 1024,
            serial: "XYZ987".into(),
            model: "Seagate Barracuda".into(),
            health: "Warning".into(),
            fw: None,
        },
    ])
}
