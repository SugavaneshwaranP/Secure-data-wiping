use tauri::State;
use rusqlite::Connection;
use crate::db::{get_settings as db_get_settings, update_settings as db_update_settings, AppSettings};

#[tauri::command]
pub fn get_settings(db: State<std::sync::Arc<std::sync::Mutex<Connection>>>) -> Result<AppSettings, String> {
    let conn = db.lock().unwrap();
    db_get_settings(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn update_settings(settings: AppSettings, db: State<std::sync::Arc<std::sync::Mutex<Connection>>>) -> Result<(), String> {
    let conn = db.lock().unwrap();
    db_update_settings(&conn, &settings).map_err(|e| e.to_string())
}
