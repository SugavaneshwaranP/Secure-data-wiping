use tauri::command;
use crate::device::Device;
use crate::cert::Certificate;
use chrono::Utc;

#[command]
pub async fn start_wipe_backend(method: String, passes: u8) -> Result<Certificate, String> {
    // Here you would trigger the actual wipe logic
    // For demo, we simulate a wipe delay
    std::thread::sleep(std::time::Duration::from_secs(3));

    // Return generated certificate
    Ok(Certificate {
        id: format!("cert-{}", Utc::now().timestamp()),
        device: Device { model: "Dell XPS 13".into(), serial: "ABC12345".into() },
        method,
        timestamp: Utc::now().to_rfc3339(),
        signer: "SecureWipe Authority".into(),
        pdf_path: "certs/demo_certificate.pdf".into(),
        json_path: "certs/demo_certificate.json".into(),
    })
}
#[tauri::command]
pub fn start_wipe() -> String {
    "Wipe started".into()
}

#[tauri::command]
pub fn get_progress() -> u8 {
    50
}
