use tauri::command;
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;

// Shared progress tracker
pub struct WipeState {
    pub progress: u8,
    pub running: bool,
}

#[derive(Clone)]
pub struct AppState {
    pub wipe_state: Arc<Mutex<WipeState>>,
}

impl AppState {
    pub fn new() -> Self {
        Self {
            wipe_state: Arc::new(Mutex::new(WipeState {
                progress: 0,
                running: false,
            })),
        }
    }
}

#[command]
pub fn start_wipe(state: tauri::State<AppState>, method: String, passes: u8) -> bool {
    let wipe_state = state.wipe_state.clone();

    {
        let mut ws = wipe_state.lock().unwrap();
        if ws.running {
            return false; // Already running
        }
        ws.running = true;
        ws.progress = 0;
    }

    // Spawn a background thread for wipe simulation
    thread::spawn(move || {
        for i in 1..=100 {
            thread::sleep(Duration::from_millis(50)); // Simulated delay
            let mut ws = wipe_state.lock().unwrap();
            ws.progress = i;
        }
        let mut ws = wipe_state.lock().unwrap();
        ws.running = false;
    });

    println!("Wipe started with method={} passes={}", method, passes);
    true
}

#[command]
pub fn get_progress(state: tauri::State<AppState>) -> u8 {
    let ws = state.wipe_state.lock().unwrap();
    ws.progress
}
