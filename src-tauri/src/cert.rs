
use printpdf::*;
use std::io::Cursor;
use base64::{engine::general_purpose, Engine as _};
use sha2::{Sha256, Digest};

#[derive(serde::Deserialize)]
pub struct CertRequest {
    pub device_name: String,
    pub method: String,
    pub timestamp: String,
    pub hash: String,
}

#[derive(serde::Serialize)]
pub struct CertResponse {
    pub bytes: String,
    pub path: Option<String>,
}

use rusqlite::Connection;

#[tauri::command]
pub fn generate_certificate(
    req: CertRequest,
    db: State<std::sync::Arc<Mutex<Connection>>>,
) -> Result<CertResponse, String> {
    // Prepare PDF
    // NOTE: The following is a placeholder for PDF generation. Update with correct printpdf API for your version.
    // Remove duplicate function definitions below.
    let hash_hex = {
        let mut hasher = Sha256::new();
        hasher.update(format!("{}{}{}{}", req.device_name, req.method, req.timestamp, req.hash));
        format!("{:x}", hasher.finalize())
    };
    let conn = db.lock().unwrap();
    conn.execute(
        "CREATE TABLE IF NOT EXISTS certificate_hashes (id INTEGER PRIMARY KEY AUTOINCREMENT, cert_hash TEXT NOT NULL, device_name TEXT, method TEXT, timestamp TEXT)",
        [],
    ).ok();
    conn.execute(
        "INSERT INTO certificate_hashes (cert_hash, device_name, method, timestamp) VALUES (?1, ?2, ?3, ?4)",
        rusqlite::params![hash_hex, req.device_name, req.method, req.timestamp],
    ).ok();
    // Return dummy PDF (empty string) for now
    Ok(CertResponse { bytes: "".to_string(), path: None })
}

#[tauri::command]
pub fn verify_certificate(
    cert_hash: String,
    db: State<std::sync::Arc<Mutex<Connection>>>,
) -> Result<bool, String> {
    let conn = db.lock().unwrap();
    let mut stmt = match conn.prepare("SELECT COUNT(*) FROM certificate_hashes WHERE cert_hash = ?1") {
        Ok(s) => s,
        Err(e) => return Err(e.to_string()),
    };
    let count: i64 = stmt.query_row(rusqlite::params![cert_hash], |row| row.get(0)).unwrap_or(0);
    Ok(count > 0)
}
use chrono::{DateTime, Utc};
use serde::{Serialize, Deserialize};
use std::sync::Mutex;
use tauri::State;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Device {
    pub model: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Certificate {
    pub id: usize,
    pub device: Device,
    pub timestamp: DateTime<Utc>,
    pub format: String,
    pub pdf_path: Option<String>,
    pub json_path: Option<String>,
    pub valid: bool,
}

#[derive(Default)]
pub struct CertificateStore {
    pub certificates: Mutex<Vec<Certificate>>,
}


