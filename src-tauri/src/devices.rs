use serde::Serialize;

#[derive(Serialize, Debug, Clone)]
pub struct Device {
    pub name: String,
    pub r#type: String,      // "SSD" or "HDD"
    pub capacity: u64,       // in GB
    pub serial: String,
    pub model: String,
    pub health: String,      // "Good", "Warning", etc.
    pub fw: Option<String>,  // firmware version may be missing
}

#[tauri::command]
pub fn list_devices() -> Result<Vec<Device>, String> {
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
