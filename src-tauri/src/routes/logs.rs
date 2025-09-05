use actix_web::{get, post, web, HttpResponse, Responder};
use serde::{Serialize, Deserialize};
use std::sync::Mutex;

#[derive(Serialize, Deserialize, Clone)]
pub struct Log {
    pub id: u64,
    pub device: String,
    pub status: String,
    pub time: String,
    pub details: String,
}

// Shared app state
pub struct AppState {
    pub logs: Mutex<Vec<Log>>,
}

#[get("/api/logs")]
async fn get_logs(data: web::Data<AppState>) -> impl Responder {
    let logs = data.logs.lock().unwrap();
    HttpResponse::Ok().json(&*logs)
}

#[post("/api/logs")]
async fn add_log(data: web::Data<AppState>, new_log: web::Json<Log>) -> impl Responder {
    let mut logs = data.logs.lock().unwrap();
    logs.insert(0, new_log.into_inner()); // prepend new log
    HttpResponse::Ok().json("Log added")
}

// Export routes
pub fn config(cfg: &mut web::ServiceConfig) {
    cfg.service(get_logs).service(add_log);
}
