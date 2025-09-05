use serde::Serialize;
use std::sync::{Arc, Mutex};
use lazy_static::lazy_static;

#[derive(Serialize)]
pub struct Progress {
  device_id: String,
  percent: u8,
  status: String,
}

lazy_static! {
  static ref PROGRESS: Arc<Mutex<Progress>> = Arc::new(Mutex::new(
    Progress { device_id: "".into(), percent: 0, status: "Idle".into() }
  ));
}

#[tauri::command]
pub fn start_wipe(device_id: String, method: String) -> String {
  let mut p = PROGRESS.lock().unwrap();
  p.device_id = device_id.clone();
  p.percent = 0;
  p.status = format!("Started using {}", method);

  // Simulated progress (real implementation will overwrite drive sectors)
  std::thread::spawn(move || {
    for i in 1..=100 {
      {
        let mut p = PROGRESS.lock().unwrap();
        p.percent = i;
        p.status = "Wiping...".into();
      }
      std::thread::sleep(std::time::Duration::from_millis(50));
    }
    {
      let mut p = PROGRESS.lock().unwrap();
      p.status = "Completed".into();
    }
  });

  format!("Wipe started for {}", device_id)
}

#[tauri::command]
pub fn get_progress() -> Progress {
  PROGRESS.lock().unwrap().clone()
}
