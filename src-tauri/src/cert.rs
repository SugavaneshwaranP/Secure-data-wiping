use tauri::command;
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

#[command]
pub fn get_certificates(state: State<CertificateStore>) -> Vec<Certificate> {
    let certs = state.certificates.lock().unwrap();
    certs.clone()
}

#[command]
pub fn generate_certificate(state: State<CertificateStore>, model: String) -> Certificate {
    let mut certs = state.certificates.lock().unwrap();
    let new_cert = Certificate {
        id: certs.len() + 1,
        device: Device { model },
        timestamp: Utc::now(),
        format: "PDF/JSON".into(),
        pdf_path: Some(format!("certificates/cert_{}.pdf", certs.len() + 1)),
        json_path: Some(format!("certificates/cert_{}.json", certs.len() + 1)),
        valid: true,
    };
    certs.push(new_cert.clone());
    new_cert
}

#[command]
pub fn verify_certificate(cert_id: usize, state: State<CertificateStore>) -> bool {
    let certs = state.certificates.lock().unwrap();
    certs.iter().find(|c| c.id == cert_id).map(|c| c.valid).unwrap_or(false)
}
