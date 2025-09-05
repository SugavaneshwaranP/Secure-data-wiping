// src/routes/settings.rs
use actix_web::{get, post, web, HttpResponse, Responder};
use serde::{Serialize, Deserialize};
use std::sync::Mutex;

#[derive(Serialize, Deserialize, Clone)]
pub struct Settings {
    pub dark_mode: bool,
    pub email_alerts: bool,
    pub auto_backup: bool,
    pub backup_frequency: String,
    pub security_enabled: bool,
}

pub struct AppState {
    pub settings: Mutex<Settings>,
}

// GET /api/settings
#[get("/api/settings")]
async fn get_settings(data: web::Data<AppState>) -> impl Responder {
    let s = data.settings.lock().unwrap();
    HttpResponse::Ok().json(&*s)
}

// POST /api/settings
#[post("/api/settings")]
async fn update_settings(data: web::Data<AppState>, new_settings: web::Json<Settings>) -> impl Responder {
    let mut s = data.settings.lock().unwrap();
    *s = new_settings.into_inner();
    HttpResponse::Ok().json(&*s)
}

// Configure routes
pub fn config(cfg: &mut web::ServiceConfig) {
    cfg.service(get_settings)
       .service(update_settings);
}
