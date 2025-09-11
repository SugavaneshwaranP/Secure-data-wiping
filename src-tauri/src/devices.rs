use tauri::command;
use serde::Serialize;
use rusqlite::{params, Connection};
use std::sync::{Arc, Mutex};
use tauri::State;
use sysinfo::{Disks, System};
use chrono::Utc;
use crate::db::{init_db, add_log};

#[derive(Serialize, Clone)]
pub struct Device {
    pub id: String,        // use UUID or path as id
    pub name: String,      // user-friendly label
    pub r#type: String,    // Laptop, Smartphone, Desktop
    pub status: String,    // Wiped, In Progress, Failed
}

#[derive(Serialize, Debug, Clone)]
pub struct DiskInfo {
    pub name: String,
    pub mount_point: String,
    pub total_space: u64,
    pub available_space: u64,
    pub disk_type: String,
}

/// List all connected storage devices (HDD, SSD, USB) with details
#[tauri::command]
pub fn list_storage_devices() -> Vec<DiskInfo> {
    let disks = Disks::new_with_refreshed_list();
    let mut result = Vec::new();
    for disk in disks.iter() {
        let name = disk.name().to_string_lossy().to_string();
        let mount_point = disk.mount_point().to_string_lossy().to_string();
        let total_space = disk.total_space();
        let available_space = disk.available_space();
        let disk_type = match disk.kind() {
            sysinfo::DiskKind::HDD => "HDD",
            sysinfo::DiskKind::SSD => "SSD",
            sysinfo::DiskKind::Unknown(_) => "Unknown",
        };
        result.push(DiskInfo {
            name,
            mount_point,
            total_space,
            available_space,
            disk_type: disk_type.to_string(),
        });
    }
    result
}
/// SQLite helper: fetch wipe status for a device
fn get_status_for_device(conn: &Connection, device_id: &str) -> String {
    conn.query_row(
        "SELECT status FROM wipe_tasks WHERE device_id = ?1 ORDER BY started_at DESC LIMIT 1",
        params![device_id],
        |row| row.get::<_, String>(0),
    )
    .unwrap_or_else(|_| "Not Started".to_string())
}

#[command]
pub fn list_devices(db: State<Arc<Mutex<Connection>>>) -> Vec<Device> {
    let sys = System::new_all();
    let disks = Disks::new_with_refreshed_list();

    let conn = db.lock().unwrap();

    let mut result = Vec::new();

    // Example: enumerate disks (storage devices)
    for disk in disks.iter() {
        let name = disk.name().to_string_lossy().to_string();
        let id = format!("{:?}", disk.mount_point()); // use mount path as id
        let dtype = "Desktop".to_string(); // map later by heuristics
        let status = get_status_for_device(&conn, &id);

        result.push(Device {
            id,
            name,
            r#type: dtype,
            status,
        });
    }

    // TODO: Extend here → detect Smartphones (via adb/usb), Laptops (via sysinfo::SystemInfo)
    result
}

#[command]
pub fn add_device(db: State<Arc<Mutex<Connection>>>, name: String, device_type: String) -> Result<String, String> {
    let conn = db.lock().unwrap();

    conn.execute(
        "INSERT INTO devices (name, type, status) VALUES (?1, ?2, ?3)",
        params![name, device_type, "Not Started"],
    )
    .map_err(|e| e.to_string())?;

    Ok("Device added successfully".to_string())
}

#[command]
pub fn update_device_status(db: State<Arc<Mutex<Connection>>>, device_id: String, status: String) -> Result<String, String> {
    let conn = db.lock().unwrap();

    conn.execute(
        "UPDATE devices SET status = ?1 WHERE id = ?2",
        params![status, device_id],
    )
    .map_err(|e| e.to_string())?;

    Ok("Device status updated successfully".to_string())
}

#[command]
pub fn wipe_device(db: tauri::State<Arc<Mutex<Connection>>>, device_id: i32) -> Result<String, String> {
    let conn = db.lock().unwrap();

    // Fetch device
    let mut stmt = conn
        .prepare("SELECT name FROM devices WHERE id=?1")
        .map_err(|e| e.to_string())?;
    let device_name: String = stmt
        .query_row(params![device_id], |row| row.get(0))
        .map_err(|e| e.to_string())?;

    // Simulate wipe (replace with actual wipe logic)
    let status = "Wiped";
    let now = Utc::now().to_rfc3339();

    // Update device status
    conn.execute(
        "UPDATE devices SET status=?1 WHERE id=?2",
        params![status, device_id],
    )
    .map_err(|e| e.to_string())?;

    // Insert log
    add_log(&conn, &device_name, status, &now, "One-click wipe executed")
        .map_err(|e| e.to_string())?;

    Ok(format!("Device {} wiped successfully", device_name))
}
