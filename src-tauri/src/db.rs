// src/db.rs
use rusqlite::{params, Connection, Result};
use std::path::PathBuf;

pub fn init_db() -> Result<Connection> {
    let mut path = tauri::api::path::data_dir().unwrap_or_else(|| PathBuf::from("."));
    path.push("wipe_app.db");

    let conn = Connection::open(path)?;

    // Create tables if they don't exist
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

    Ok(conn)
}

// Example: insert a log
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

// Example: fetch logs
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
