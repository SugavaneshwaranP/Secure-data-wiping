use actix_web::{web, App, HttpServer};
use std::sync::Mutex;
use std::sync::Arc;

mod device;
mod wipe;
use wipe::*;
mod cert;
mod verify;
// src/routes/mod.rs
pub mod logs;
pub mod settings;
use settings::{SettingsStore, get_settings, update_settings};
mod support;
use support::{SupportStore, submit_support, get_support_messages};
mod analytics;
use analytics::{get_daily_stats, get_device_types};

use std::sync::Arc;

use device::*;
use wipe::*;
use cert::*;
use verify::*;
use routes::logs::{AppState as LogState, config as logs_config};

fn main() {
    // Shared state for logs
    let log_state = web::Data::new(LogState {
        logs: Mutex::new(Vec::new()),
    });

    // Start Actix web server in separate thread
    std::thread::spawn(move || {
        let server = HttpServer::new(move || {
            App::new()
                .app_data(log_state.clone())
                .configure(logs_config)
        })
        .bind("127.0.0.1:8080")
        .expect("Cannot bind to 127.0.0.1:8080")
        .run();

        let _ = futures::executor::block_on(server);
    });

    // Start Tauri app
    tauri::Builder::default()
            .manage(Arc::new(SupportStore::default())) // add support state

        .manage(Arc::new(SettingsStore::default())) // shared settings state
        .manage(Arc::new(NotificationStore::default())) 
    
        .invoke_handler(tauri::generate_handler![
            // Device commands
            device::list_devices,
            wipe::start_wipe,
            wipe::get_progress,
            cert::generate_certificate,
            cert::verify_certificate,

            // Certificate extra commands
            fetch_certificate,
            verify_signature,
            open_transparency_log,
            // Support commands
            submit_support,
        get_support_messages,

            get_settings,
            update_settings,
            // Analytics commands
             get_daily_stats,
        get_device_types,

                start_wipe_backend, // <- add this

        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

// Tauri commands for certificate handling
#[tauri::command]
fn fetch_certificate(cert_id: String) -> Result<Certificate, String> {
    Ok(Certificate {
        id: cert_id.clone(),
        device: Device { model: "Dell XPS 13".into(), serial: "ABC12345".into() },
        method: "NIST 800-88 Purge".into(),
        timestamp: chrono::Utc::now().to_rfc3339(),
        signer: "SecureWipe Authority".into(),
        pdf_path: format!("certs/{}/certificate.pdf", cert_id),
        json_path: format!("certs/{}/certificate.json", cert_id),
    })
}

#[tauri::command]
fn verify_signature(cert_id: String) -> Result<bool, String> {
    // Placeholder cryptographic verification
    Ok(true)
}

#[tauri::command]
fn open_transparency_log(cert_id: String) -> Result<String, String> {
    Ok(format!("https://transparency-log.org/certs/{}", cert_id))
}
