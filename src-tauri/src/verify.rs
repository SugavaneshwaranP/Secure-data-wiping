use serde::Deserialize;
use std::fs;

#[derive(Deserialize)]
struct WipeCertificate {
  cert_id: String,
  device_id: String,
  status: String,
}

#[tauri::command]
pub fn verify_certificate(path: String) -> bool {
  let data = fs::read_to_string(path).unwrap();
  let cert: WipeCertificate = serde_json::from_str(&data).unwrap();
  cert.status == "Success"
}
