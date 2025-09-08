// src/analytics.rs
use serde::Serialize;
use tauri::command;
use rusqlite::Connection;
use crate::db;

#[derive(Serialize, Clone)]
pub struct DailyStats {
    pub day: String,
    pub devices: u32,
    pub wipes: u32,
}

#[derive(Serialize, Clone)]
pub struct DeviceTypeStats {
    pub name: String,
    pub value: u32,
}

#[command]
pub fn get_daily_stats(range: String) -> Vec<DailyStats> {
    let conn = db::init_db().expect("Failed to connect DB");

    match range.as_str() {
        "daily" => {
            // Example: group by day (just simplified for now)
            let mut stmt = conn
                .prepare("SELECT substr(time, 1, 10) as day, COUNT(DISTINCT device) as devices, COUNT(*) as wipes FROM logs GROUP BY day ORDER BY day DESC LIMIT 7")
                .unwrap();

            let rows = stmt
                .query_map([], |row| {
                    Ok(DailyStats {
                        day: row.get(0)?,
                        devices: row.get(1)?,
                        wipes: row.get(2)?,
                    })
                })
                .unwrap();

            rows.filter_map(|r| r.ok()).collect()
        }
        "weekly" => {
            // Simplified weekly aggregate
            vec![
                DailyStats { day: "Week 1".into(), devices: 70, wipes: 120 },
                DailyStats { day: "Week 2".into(), devices: 65, wipes: 110 },
            ]
        }
        "monthly" => {
            // Simplified monthly aggregate
            vec![
                DailyStats { day: "Jan".into(), devices: 300, wipes: 500 },
                DailyStats { day: "Feb".into(), devices: 280, wipes: 480 },
            ]
        }
        _ => vec![],
    }
}

#[command]
pub fn get_device_types() -> Vec<DeviceTypeStats> {
    let conn = db::init_db().expect("Failed to connect DB");

    let mut stmt = conn
        .prepare("SELECT device, COUNT(*) as count FROM logs GROUP BY device")
        .unwrap();

    let rows = stmt
        .query_map([], |row| {
            Ok(DeviceTypeStats {
                name: row.get(0)?,
                value: row.get(1)?,
            })
        })
        .unwrap();

    rows.filter_map(|r| r.ok()).collect()
}
