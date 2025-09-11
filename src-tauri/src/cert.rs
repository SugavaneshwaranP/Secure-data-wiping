use std::sync::{Arc, Mutex};
use tauri::State;
use rusqlite::Connection;
use sha2::{Sha256, Digest};

#[tauri::command]
pub fn get_certificates(db: State<Arc<Mutex<Connection>>>) -> Result<Vec<(i32, String, String, String, String)>, String> {
    let conn = db.lock().unwrap();
    let mut stmt = conn.prepare("SELECT id, cert_id, device_id, status, issued_at FROM certificates").map_err(|e| e.to_string())?;
    let cert_iter = stmt.query_map([], |row| {
        Ok((
            row.get(0)?,
            row.get(1)?,
            row.get(2)?,
            row.get(3)?,
            row.get(4)?
        ))
    }).map_err(|e| e.to_string())?;
    let mut results = Vec::new();
    for r in cert_iter {
        results.push(r.map_err(|e| e.to_string())?);
    }
    Ok(results)
}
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


#[tauri::command]
pub fn generate_certificate(
    req: CertRequest,
    db: State<Arc<Mutex<Connection>>>,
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
    db: State<Arc<Mutex<Connection>>>,
) -> Result<bool, String> {
    let conn = db.lock().unwrap();
    let mut stmt = match conn.prepare("SELECT COUNT(*) FROM certificate_hashes WHERE cert_hash = ?1") {
        Ok(s) => s,
        Err(e) => return Err(e.to_string()),
    };
    let count: i64 = stmt.query_row(rusqlite::params![cert_hash], |row| row.get(0)).unwrap_or(0);
    Ok(count > 0)
}



