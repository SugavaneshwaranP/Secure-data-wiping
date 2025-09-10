use rand;
use tauri::command;
use std::sync::{Arc, Mutex, atomic::{AtomicBool, Ordering}};
use std::thread;
use std::time::{Duration, Instant};
use rusqlite::Connection;
use chrono::Utc;
use crate::db::add_log;

// Shared progress tracker

#[derive(Clone, Default)]
pub struct WipeState {
    pub progress: u8,
    pub running: bool,
    pub current_pass: u8,
    pub estimated_time: Option<u64>,
    pub status: String,
    pub cancel: Arc<AtomicBool>,
}

#[derive(Clone)]
pub struct AppState {
    pub wipe_state: Arc<Mutex<WipeState>>,
    pub cancel_flag: Arc<AtomicBool>,
}

impl AppState {
    pub fn new() -> Self {
        Self {
            wipe_state: Arc::new(Mutex::new(WipeState {
                progress: 0,
                running: false,
                current_pass: 0,
                estimated_time: None,
                status: "Idle".to_string(),
                cancel: Arc::new(AtomicBool::new(false)),
            })),
            cancel_flag: Arc::new(AtomicBool::new(false)),
        }
    }
}


#[derive(serde::Serialize, Clone)]
pub struct WipeStatus {
    pub progress: u8,
    pub current_pass: u8,
    pub estimated_time: Option<u64>,
    pub status: String,
}

#[command]
pub fn start_wipe(
    state: tauri::State<AppState>,
    db: tauri::State<std::sync::Arc<Mutex<Connection>>>,
    device_path: String,
    method: String,
    confirm_raw: Option<bool>,
) -> Result<(), String> {
    // Only allow official wipe methods
    let allowed_methods = ["NIST", "DoD"];
    if !allowed_methods.iter().any(|&m| method.to_uppercase().contains(m)) {
        return Err("Only official wipe methods (NIST, DoD) are allowed".to_string());
    }
    // Block raw disk writes unless confirmed
    if device_path.to_lowercase().contains("raw") && confirm_raw != Some(true) {
        return Err("Raw disk writes are blocked unless explicitly confirmed".to_string());
    }
    let wipe_state = state.wipe_state.clone();
    let cancel_flag = state.cancel_flag.clone();
    let db = db.inner().clone();

    {
        let mut ws = wipe_state.lock().unwrap();
        if ws.running {
            return Err("Wipe already running".to_string());
        }
        ws.running = true;
        ws.progress = 0;
        ws.current_pass = 0;
        ws.status = "Starting".to_string();
        ws.estimated_time = None;
        ws.cancel.store(false, Ordering::SeqCst);
    }
    cancel_flag.store(false, Ordering::SeqCst);

    let method_clone = method.clone();
    thread::spawn(move || {
        let passes: u64 = 3;
        let total_bytes: u64 = 1024 * 1024 * 100; // Simulate 100MB for demo
        let mut written: u64 = 0;
        let mut ws = wipe_state.lock().unwrap();
        ws.status = "Wiping".to_string();
        drop(ws);
        let start_time = Instant::now();
        for pass in 1..=passes {
            // Optionally: log method used for each pass if needed
            let pattern = match pass {
                1 => 0x00,
                2 => 0xFF,
                _ => rand::random::<u8>(),
            };
            let mut ws = wipe_state.lock().unwrap();
            ws.current_pass = pass as u8;
            ws.status = format!("Pass {} in progress", pass);
            drop(ws);
            // Simulate writing in chunks
            for chunk in 0..100 {
                if cancel_flag.load(Ordering::SeqCst) {
                    let mut ws = wipe_state.lock().unwrap();
                    ws.status = "Cancelled".to_string();
                    ws.running = false;
                    break;
                }
                thread::sleep(Duration::from_millis(30));
                let chunk_size = total_bytes / (passes * 100);
                written = written.saturating_add(chunk_size);
                let mut ws = wipe_state.lock().unwrap();
                // Calculate progress safely
                let progress = if passes > 0 {
                    ((pass as u64 - 1) * 100 / passes + chunk / passes) as u8
                } else {
                    0
                };
                ws.progress = progress;
                // Prevent division by zero
                ws.estimated_time = if total_bytes > 0 {
                    Some(((total_bytes - written) / total_bytes * 10) + 1)
                } else {
                    Some(0)
                };
                drop(ws);
            }
            // Log pass
            let now = Utc::now().to_rfc3339();
            let conn = db.lock().unwrap();
            let _ = add_log(&conn, &device_path, "Wipe Pass", &now, &format!("Pass {} complete (pattern 0x{:02X})", pass, pattern));
        }
    let mut ws = wipe_state.lock().unwrap();
    ws.progress = 100;
    ws.status = "Completed".to_string();
    ws.running = false;
    // Optionally: log completion with method
// ...existing code...
    });
    Ok(())
}

#[command]
pub fn get_progress(state: tauri::State<AppState>) -> WipeStatus {
    let ws = state.wipe_state.lock().unwrap();
    WipeStatus {
        progress: ws.progress,
        current_pass: ws.current_pass,
        estimated_time: ws.estimated_time,
        status: ws.status.clone(),
    }
}

#[command]
pub fn cancel_wipe(state: tauri::State<AppState>) {
    let ws = state.wipe_state.lock().unwrap();
    ws.cancel.store(true, Ordering::SeqCst);
}
