use tauri::command;
use chrono::{DateTime, Utc};
use serde::Serialize;

#[derive(Serialize)]
pub struct Certificate {
    pub issued_at: DateTime<Utc>,
    pub valid: bool,
}

#[command]
pub fn fetch_certificate() -> Certificate {
    Certificate {
        issued_at: Utc::now(),
        valid: true,
    }
}

#[command]
pub fn verify_certificate() -> bool {
    true
}

#[command]
pub fn generate_certificate() -> Certificate {
    Certificate {
        issued_at: Utc::now(),
        valid: true,
    }
}
