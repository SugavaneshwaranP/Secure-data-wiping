use tauri::command;

#[command]
pub fn start_wipe() -> bool {
    true
}

#[command]
pub fn get_progress() -> u8 {
    100
}
