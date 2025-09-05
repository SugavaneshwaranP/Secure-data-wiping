use tauri::command;

#[command]
pub fn get_settings() -> String {
    "user-settings".into()
}

#[command]
pub fn update_settings() -> bool {
    true
}

#[command]
pub fn open_transparency_log() -> bool {
    true
}
