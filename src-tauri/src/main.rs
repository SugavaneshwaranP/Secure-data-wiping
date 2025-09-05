#![cfg_attr(
    all(not(debug_assertions), target_os = "windows"),
    windows_subsystem = "windows"
)]

mod devices;
mod logs;
mod settings;
mod cert;
mod wipe;

use tauri::Manager;
use tauri_plugin_opener::init;

// Commands
use devices::*;
use wipe::*;
use cert::*;
use settings::*;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

fn main() {
    tauri::Builder::default()
        .plugin(init())
        .invoke_handler(tauri::generate_handler![
            greet,
            // Devices
            list_devices,
            // Wipe
            start_wipe,
            get_progress,
            // Certificate
            generate_certificate,
            verify_certificate,
            fetch_certificate,
            // Settings
            get_settings,
            update_settings,
            open_transparency_log
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
