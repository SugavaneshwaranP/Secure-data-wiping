// ---------------------- SETTINGS FUNCTIONS ----------------------

use serde::{Serialize, Deserialize};

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct AppSettings {
    pub theme: String, // "light" or "dark"
    pub wipe_method_default: String,
    pub log_retention_days: u32,
}

pub fn get_settings(conn: &Connection) -> Result<AppSettings> {
    let mut stmt = conn.prepare("SELECT key, value FROM settings")?;
    let mut theme = "light".to_string();
    let mut wipe_method_default = "NIST 3-pass".to_string();
    let mut log_retention_days = 30u32;
    for row in stmt.query_map([], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))? {
        let (key, value) = row?;
        match key.as_str() {
            "theme" => theme = value,
            "wipe_method_default" => wipe_method_default = value,
            "log_retention_days" => log_retention_days = value.parse().unwrap_or(30),
            _ => {}
        }
    }
    Ok(AppSettings { theme, wipe_method_default, log_retention_days })
}

pub fn update_settings(conn: &Connection, settings: &AppSettings) -> Result<()> {
    conn.execute("CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)", [])?;
    conn.execute("INSERT OR REPLACE INTO settings (key, value) VALUES ('theme', ?1)", params![settings.theme.clone()])?;
    conn.execute("INSERT OR REPLACE INTO settings (key, value) VALUES ('wipe_method_default', ?1)", params![settings.wipe_method_default.clone()])?;
    conn.execute("INSERT OR REPLACE INTO settings (key, value) VALUES ('log_retention_days', ?1)", params![settings.log_retention_days.to_string()])?;
    Ok(())
}
// src/db.rs
use rusqlite::{params, Connection, Result};
use std::path::PathBuf;

pub fn init_db() -> Result<Connection> {
    let mut path = PathBuf::from(".");
    path.push("wipe_app.db");

    let conn = Connection::open(path)?;

    // Create settings table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)",
        [],
    )?;
    // Create devices table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS devices (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            type TEXT NOT NULL,
            status TEXT NOT NULL
        )",
        [],
    )?;

    // Create logs table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            device TEXT NOT NULL,
            status TEXT NOT NULL,
            time TEXT NOT NULL,
            details TEXT
        )",
        [],
    )?;

    // Create support messages table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS support_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )",
        [],
    )?;

    // Create certificates table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS certificates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cert_id TEXT NOT NULL,
            device_id TEXT NOT NULL,
            status TEXT NOT NULL,
            issued_at TEXT NOT NULL
        )",
        [],
    )?;
    // Create certificate_hashes table for digital hash storage
    conn.execute(
        "CREATE TABLE IF NOT EXISTS certificate_hashes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cert_hash TEXT NOT NULL,
            device_name TEXT,
            method TEXT,
            timestamp TEXT
        )",
        [],
    )?;

    Ok(conn)
}

// ---------------------- DEVICE FUNCTIONS ----------------------

pub fn add_device(conn: &Connection, name: &str, device_type: &str, status: &str) -> Result<()> {
    conn.execute(
        "INSERT INTO devices (name, type, status) VALUES (?1, ?2, ?3)",
        params![name, device_type, status],
    )?;
    Ok(())
}

pub fn update_device_status(conn: &Connection, id: i32, status: &str) -> Result<()> {
    conn.execute(
        "UPDATE devices SET status = ?1 WHERE id = ?2",
        params![status, id],
    )?;
    Ok(())
}

pub fn get_devices(conn: &Connection) -> Result<Vec<(i32, String, String, String)>> {
    let mut stmt = conn.prepare("SELECT id, name, type, status FROM devices")?;
    let rows = stmt.query_map([], |row| {
        Ok((
            row.get(0)?, // id
            row.get(1)?, // name
            row.get(2)?, // type
            row.get(3)?, // status
        ))
    })?;

    let mut results = Vec::new();
    for r in rows {
        results.push(r?);
    }
    Ok(results)
}

// ---------------------- LOG FUNCTIONS ----------------------

pub fn add_log(
    conn: &Connection,
    device: &str,
    status: &str,
    time: &str,
    details: &str,
) -> Result<()> {
    conn.execute(
        "INSERT INTO logs (device, status, time, details) VALUES (?1, ?2, ?3, ?4)",
        params![device, status, time, details],
    )?;
    Ok(())
}

pub fn get_logs(conn: &Connection) -> Result<Vec<(i32, String, String, String, String)>> {
    let mut stmt = conn.prepare("SELECT id, device, status, time, details FROM logs")?;
    let rows = stmt.query_map([], |row| {
        Ok((
            row.get(0)?,
            row.get(1)?,
            row.get(2)?,
            row.get(3)?,
            row.get(4)?,
        ))
    })?;

    let mut results = Vec::new();
    for r in rows {
        results.push(r?);
    }
    Ok(results)
}
