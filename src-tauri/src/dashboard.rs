use serde::Serialize;
use sysinfo::{System, CpuRefreshKind, RefreshKind};
use rusqlite::Connection;
use chrono::{NaiveDate, Utc, Duration};

#[derive(Serialize)]
pub struct Stat {
    pub title: String,
    pub value: usize,
    pub color: String,
}

#[derive(Serialize)]
pub struct ChartPoint {
    pub day: String,
    pub wipes: usize,
}

#[derive(Serialize)]
pub struct Activity {
    pub status: String,
    pub message: String,
    pub time: String,
}

#[derive(Serialize)]
pub struct DiskInfo {
    pub name: String,
    pub total_space: u64,
    pub available_space: u64,
}

#[derive(Serialize)]
pub struct DashboardResponse {
    pub stats: Vec<Stat>,
    pub weekly_trend: Vec<ChartPoint>,
    pub recent_activity: Vec<Activity>,
    pub disks: Vec<DiskInfo>,
}

#[tauri::command]
pub fn get_dashboard_data(db: tauri::State<std::sync::Arc<std::sync::Mutex<Connection>>>) -> Result<DashboardResponse, String> {
    // Refresh system info
    let mut sys = System::new_with_specifics(RefreshKind::everything());
    sys.refresh_all();

    // Disks
    let disks_struct = sysinfo::Disks::new_with_refreshed_list();
    let disks: Vec<DiskInfo> = disks_struct.iter().map(|d| DiskInfo {
        name: d.name().to_string_lossy().to_string(),
        total_space: d.total_space(),
        available_space: d.available_space(),
    }).collect();

    // DB queries
    let conn = db.lock().unwrap();
    // Total wipes
    let total_wipes: usize = conn.query_row(
        "SELECT COUNT(*) FROM logs WHERE status = 'Completed' OR status = 'Success'",
        [],
        |row| row.get(0),
    ).unwrap_or(0);
    // Failures
    let failures: usize = conn.query_row(
        "SELECT COUNT(*) FROM logs WHERE status = 'Failed' OR status = 'Error'",
        [],
        |row| row.get(0),
    ).unwrap_or(0);

    // Weekly trend (wipes per day, last 7 days)
    let mut weekly_trend = Vec::new();
    let today = Utc::now().date_naive();
    for i in (0..7).rev() {
        let day = today - Duration::days(i);
        let count: usize = conn.query_row(
            "SELECT COUNT(*) FROM logs WHERE (status = 'Completed' OR status = 'Success') AND date(time) = ?1",
            [day.to_string()],
            |row| row.get(0),
        ).unwrap_or(0);
        let day_str = day.format("%a").to_string();
        weekly_trend.push(ChartPoint { day: day_str, wipes: count });
    }

    // Recent activity (last 5 logs)
    let mut stmt = conn.prepare("SELECT status, details, time FROM logs ORDER BY id DESC LIMIT 5").map_err(|e| e.to_string())?;
    let recent_activity = stmt
        .query_map([], |row| {
            Ok(Activity {
                status: row.get(0)?,
                message: row.get(1)?,
                time: row.get(2)?,
            })
        })
        .map_err(|e| e.to_string())?
        .filter_map(|r| r.ok())
        .collect();

    // Stats
    let stats = vec![
        Stat {
            title: "CPU Usage (%)".into(),
            value: sys.global_cpu_info().cpu_usage() as usize,
            color: "bg-blue-500".into(),
        },
        Stat {
            title: "Memory Usage (MB)".into(),
            value: ((sys.total_memory() - sys.available_memory()) / 1024) as usize,
            color: "bg-green-500".into(),
        },
        Stat {
            title: "Total Wipes".into(),
            value: total_wipes,
            color: "bg-yellow-500".into(),
        },
        Stat {
            title: "Failures".into(),
            value: failures,
            color: "bg-red-500".into(),
        },
        Stat {
            title: "Active Disks".into(),
            value: disks.len(),
            color: "bg-purple-500".into(),
        },
    ];

    Ok(DashboardResponse {
        stats,
        weekly_trend,
        recent_activity,
        disks,
    })
}
