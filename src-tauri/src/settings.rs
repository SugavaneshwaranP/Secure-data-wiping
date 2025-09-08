use serde::{Serialize, Deserialize};
use std::sync::Mutex;
use tauri::State;

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct Settings {
    pub dark_mode: bool,
    pub auto_certificate: bool,
}

#[derive(Default)]
pub struct SettingsStore {
    pub current: Mutex<Settings>,
}

#[tauri::command]
pub fn fetch_settings(state: State<SettingsStore>) -> Result<Settings, String> {
    let settings = state.current.lock().unwrap();
    Ok(settings.clone())
}

#[tauri::command]
pub fn save_settings(new_settings: Settings, state: State<SettingsStore>) -> Result<(), String> {
    let mut settings = state.current.lock().unwrap();
    *settings = new_settings;
    Ok(())
}

#[tauri::command]
pub fn open_transparency_log() -> bool {
    true
}
