// src/notifications.rs
use actix_web::{get, post, web, HttpResponse, Responder};
use serde::{Serialize, Deserialize};
use std::sync::Mutex;

#[derive(Serialize, Deserialize, Clone)]
pub struct Notification {
    pub id: u64,
    pub r#type: String,   // success, warning, error
    pub title: String,
    pub message: String,
    pub time: String,
}

pub struct AppState {
    pub notifications: Mutex<Vec<Notification>>,
}

#[get("/api/notifications")]
async fn get_notifications(data: web::Data<AppState>) -> impl Responder {
    let notifications = data.notifications.lock().unwrap();
    HttpResponse::Ok().json(&*notifications)
}

#[post("/api/notifications")]
async fn push_notification(
    data: web::Data<AppState>,
    new: web::Json<Notification>,
) -> impl Responder {
    let mut notifications = data.notifications.lock().unwrap();
    notifications.insert(0, new.into_inner());
    HttpResponse::Ok().json("Notification added")
}

pub fn config(cfg: &mut web::ServiceConfig) {
    cfg.service(get_notifications).service(push_notification);
}
