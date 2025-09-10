use serde::Serialize;
use sysinfo::{System, CpuRefreshKind, RefreshKind};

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
pub fn get_dashboard_data() -> Result<DashboardResponse, String> {
    // ✅ refresh only what we need (CPU, memory, disks)
    let mut sys = System::new_with_specifics(
        RefreshKind::new().with_cpu(CpuRefreshKind::everything()).with_memory().with_disks_list().with_disks()
    );
    sys.refresh_all();

    // ✅ Get disks info in real-time
    let disks: Vec<DiskInfo> = sys.disks().iter().map(|d| {
        DiskInfo {
            name: d.name().to_string_lossy().to_string(),
            total_space: d.total_space(),
            available_space: d.available_space(),
        }
    }).collect();

    // ✅ Real-time stats
    let stats = vec![
        Stat { 
            title: "CPU Usage (%)".into(), 
            value: sys.global_cpu_info().cpu_usage() as usize, 
            color: "bg-blue-500".into() 
        },
        Stat { 
            title: "Memory Usage (MB)".into(), 
            value: ((sys.total_memory() - sys.available_memory()) / 1024) as usize, 
            color: "bg-green-500".into() 
        },
        Stat { 
            title: "Total Processes".into(), 
            value: sys.processes().len(), 
            color: "bg-yellow-500".into() 
        },
        Stat { 
            title: "Active Disks".into(), 
            value: disks.len(), 
            color: "bg-purple-500".into() 
        },
    ];

    // ⚡ Weekly trend → (for now, simulate; later you can store in DB/logs)
    let weekly_trend = vec![
        ChartPoint { day: "Mon".into(), wipes: 2 },
        ChartPoint { day: "Tue".into(), wipes: 3 },
        ChartPoint { day: "Wed".into(), wipes: 1 },
        ChartPoint { day: "Thu".into(), wipes: 4 },
        ChartPoint { day: "Fri".into(), wipes: 0 },
        ChartPoint { day: "Sat".into(), wipes: 5 },
        ChartPoint { day: "Sun".into(), wipes: 1 },
    ];

    // ⚡ Recent activity → just examples (later: fetch from logs / DB)
    let recent_activity = vec![
        Activity { status: "success".into(), message: "Wipe completed".into(), time: "12:30".into() },
        Activity { status: "warning".into(), message: "Low disk space".into(), time: "13:10".into() },
        Activity { status: "error".into(), message: "Drive access denied".into(), time: "14:00".into() },
    ];

    Ok(DashboardResponse {
        stats,
        weekly_trend,
        recent_activity,
        disks,
    })
}
