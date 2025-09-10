#![cfg_attr(
    all(not(debug_assertions), target_os = "windows"),
    windows_subsystem = "windows"
)]

mod devices;
mod logs;
mod settings;
mod cert;
mod wipe;
mod dashboard; // ✅ add this

use tauri_plugin_opener::init;

// Commands
use devices::*;
use wipe::*;
use cert::*;
use settings::*;
use logs::*; 
use dashboard::get_dashboard_data;


#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

fn main() {
    tauri::Builder::default()
        .plugin(init())
        // Shared state for settings, wipe progress, certificates
        .manage(settings::SettingsStore {
            current: std::sync::Mutex::new(settings::Settings {
                dark_mode: false,
                auto_certificate: true,
            }),
        })
        .manage(wipe::AppState::new())
        .manage(cert::CertificateStore::default())
        // ✅ Fixed: use new() instead of default()
        .manage(devices::DeviceStore::new()) 
        .manage(logs::LogsStore::new())
        .invoke_handler(tauri::generate_handler![
            // General
            greet,

            // Devices
            list_devices,

            // Wipe
            start_wipe,
            get_progress,



            // Certificates
            generate_certificate,
            verify_certificate,
            get_certificates,

            // Settings
            fetch_settings,
            save_settings,
            open_transparency_log,
            // Dashboard
            get_dashboard_data, // for Dashboard
            // Logs
            get_logs,          // for Analytics & ProgressLog
       ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
