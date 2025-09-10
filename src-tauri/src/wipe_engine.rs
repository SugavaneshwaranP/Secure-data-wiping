use tauri::Emitter;
use tauri::Manager;
// src-tauri/src/wipe_engine.rs
use anyhow::Result;
use rusqlite::Connection;
use serde_json::Value;
use std::sync::{Arc, Mutex};
use tauri::AppHandle;
use tokio::io::{AsyncBufReadExt, BufReader};
use tokio::process::Command;
use crate::db;

pub async fn start_wipe_background(
    app: AppHandle,
    db_conn: Arc<Mutex<Connection>>,
    device_id: i32,
    device_path: String,
    method: String,
    dry_run: bool,
) -> Result<()> {
    // Update DB -> In Progress
    {
        let conn = db_conn.lock().unwrap();
        db::update_device_status(&conn, device_id, "In Progress")?;
        db::add_log(&conn, &device_path, "Started", &chrono::Utc::now().to_rfc3339(), "Wipe started")?;
    }

    // find helper binary path (assuming shipped in Tauri bundle)
    let helper_path = std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(|d| d.join("privileged_helper")))
        .unwrap_or_else(|| std::path::PathBuf::from("./privileged_helper")); // fallback

    let mut cmd = Command::new(helper_path);
    cmd.arg("--device").arg(&device_path);
    cmd.arg("--method").arg(&method);
    if dry_run {
        cmd.arg("--dry-run");
    }

    // spawn and capture stdout
    let mut child = cmd.stdout(std::process::Stdio::piped()).spawn()?;
    if let Some(stdout) = child.stdout.take() {
        let mut reader = BufReader::new(stdout).lines();

        while let Some(line) = reader.next_line().await? {
            // parse json emitted by helper
            if let Ok(v) = serde_json::from_str::<Value>(&line) {
                // forward to frontend
                 let _ = app.emit("wipe-progress", v.clone());
                // also persist important events
                if let Some(stage) = v.get("stage").and_then(|s| s.as_str()) {
                    let mut details = v.to_string();
                    let conn = db_conn.lock().unwrap();
                    match stage {
                        "start" => {
                            let _ = db::add_log(&conn, &device_path, "started", &chrono::Utc::now().to_rfc3339(), &details);
                        }
                        "progress" => {
                            let _ = db::add_log(&conn, &device_path, "progress", &chrono::Utc::now().to_rfc3339(), &details);
                        }
                        "done" => {
                            if v.get("success").and_then(|s| s.as_bool()) == Some(true) {
                                let _ = db::update_device_status(&conn, device_id, "Wiped");
                                let _ = db::add_log(&conn, &device_path, "completed", &chrono::Utc::now().to_rfc3339(), &details);
                            } else {
                                let _ = db::update_device_status(&conn, device_id, "Failed");
                                let _ = db::add_log(&conn, &device_path, "failed", &chrono::Utc::now().to_rfc3339(), &details);
                            }
                        }
                        _ => {
                            let _ = db::add_log(&conn, &device_path, "info", &chrono::Utc::now().to_rfc3339(), &details);
                        }
                    }
                }
            } else {
                // non-json lines fallback
                 let _ = app.emit("wipe-progress", line.clone());
            }
        }
    }

    let status = child.wait().await?;
    if !status.success() {
        // already logged in the loop; ensure DB says failed
        let conn = db_conn.lock().unwrap();
        let _ = db::update_device_status(&conn, device_id, "Failed");
    } else {
        // Generate certificate (call your cert module) - placeholder
        // let cert_hash = cert::generate_and_store_cert(&conn, ...).await?;
        // app.emit_all("wipe-complete", json!({ "task": device_id, "cert_hash": cert_hash }));
         app.emit("wipe-complete", serde_json::json!({ "device_id": device_id, "status": "done" }))?;
    }

    Ok(())
}
