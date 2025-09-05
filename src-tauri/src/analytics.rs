// src/analytics.rs
use serde::Serialize;
use tauri::command;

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

// Dummy data for now; replace with DB queries
#[command]
pub fn get_daily_stats(range: String) -> Vec<DailyStats> {
    match range.as_str() {
        "daily" => vec![
            DailyStats { day: "Mon".into(), devices: 12, wipes: 30 },
            DailyStats { day: "Tue".into(), devices: 18, wipes: 42 },
            DailyStats { day: "Wed".into(), devices: 10, wipes: 28 },
        ],
        "weekly" => vec![
            DailyStats { day: "Week 1".into(), devices: 70, wipes: 120 },
            DailyStats { day: "Week 2".into(), devices: 65, wipes: 110 },
        ],
        "monthly" => vec![
            DailyStats { day: "Jan".into(), devices: 300, wipes: 500 },
            DailyStats { day: "Feb".into(), devices: 280, wipes: 480 },
        ],
        _ => vec![],
    }
}

#[command]
pub fn get_device_types() -> Vec<DeviceTypeStats> {
    vec![
        DeviceTypeStats { name: "Laptop".into(), value: 40 },
        DeviceTypeStats { name: "PC".into(), value: 25 },
        DeviceTypeStats { name: "Server".into(), value: 20 },
        DeviceTypeStats { name: "Tablet".into(), value: 15 },
    ]
}
