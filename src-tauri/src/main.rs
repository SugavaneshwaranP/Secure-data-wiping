// inside src-tauri/src/main.rs (add imports)
mod db;
mod wipe_engine;
mod dashboard;
mod devices;
mod wipe;
mod logs;
mod cert;
mod settings;

use std::sync::{Arc, Mutex};
use rusqlite::Connection;
use tauri::{Manager, AppHandle};
use dashboard::get_dashboard_data;
use devices::{list_devices, add_device, update_device_status, wipe_device};
use wipe::{start_wipe, get_progress, AppState};
use logs::LogsStore;
use cert::{generate_certificate, verify_certificate, CertificateStore};
use settings::{get_settings, update_settings};

struct DbState {
    conn: Arc<Mutex<Connection>>,
}

#[tauri::command]
fn start_wipe_background(
    app: tauri::AppHandle,
    state: tauri::State<'_, DbState>,
    device_id: i32,
    device_path: String,
    method: Option<String>,
    dry_run: Option<bool>,
) -> Result<String, String> {
    let method = method.unwrap_or_else(|| "dd_zero".to_string());
    let dry_run = dry_run.unwrap_or(true); // default safe: dry-run true
    {
        // quick validation: device path must start with /dev/
        if !device_path.starts_with("/dev/") {
            return Err("device path must start with /dev/".into());
        }
    }
    // spawn background task
    let app2 = app.clone();
    let conn_arc = state.conn.clone();
    tauri::async_runtime::spawn(async move {
        if let Err(e) = wipe_engine::start_wipe_background(app2, conn_arc, device_id, device_path, method, dry_run).await {
            eprintln!("wipe task error: {:?}", e);
        }
    });

    Ok("wipe_started".into())
}

// in main() when building tauri:
fn main() {
    let conn = db::init_db().expect("db init");
    let db_state = DbState {
        conn: Arc::new(Mutex::new(conn)),
    };

    tauri::Builder::default()
        .manage(db_state)
        .manage(AppState::new())
        .manage(LogsStore::new())
        .manage(CertificateStore::default())
    // .manage(SettingsStore::default())
        .invoke_handler(tauri::generate_handler![
            get_dashboard_data,
            list_devices,
            add_device,
            update_device_status,
            wipe_device,
            start_wipe,
            get_progress,
            generate_certificate, // now takes db state
            verify_certificate,    // new command: cross-check cert hash
            get_settings,
            update_settings,
            devices::list_storage_devices
        ])
        .run(tauri::generate_context!())
        .expect("error");
}
