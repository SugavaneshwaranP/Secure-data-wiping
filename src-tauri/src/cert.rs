use serde::{Serialize, Deserialize};
use std::fs;
use chrono::Utc;
use uuid::Uuid;

#[derive(Serialize, Deserialize)]
pub struct WipeCertificate {
    cert_id: String,
    device_id: String,
    method: String,
    timestamp: String,
    status: String,
}

// Optional struct for internal use
pub struct Certificate {
    pub id: String,
    pub issued_at: chrono::DateTime<Utc>,
    pub valid: bool,
}

// Generate a certificate and save it as JSON
#[tauri::command]
pub fn generate_certificate(device_id: String, method: String) -> String {
    let cert = WipeCertificate {
        cert_id: Uuid::new_v4().to_string(),
        device_id,
        method,
        timestamp: Utc::now().to_rfc3339(),
        status: "Success".into(),
    };

    let json = serde_json::to_string_pretty(&cert).unwrap();
    fs::write("certificate.json", &json).unwrap();

    "certificate.json".into()
}

// Dummy verification function
#[tauri::command]
pub fn verify_certificate(cert_id: String) -> bool {
    true
}
