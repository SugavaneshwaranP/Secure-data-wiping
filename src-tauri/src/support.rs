// src/support.rs
use actix_web::{post, get, web, HttpResponse, Responder};
use serde::{Serialize, Deserialize};
use std::sync::Mutex;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SupportMessage {
    pub name: String,
    pub email: String,
    pub message: String,
}

// Shared state for storing messages in memory
pub struct SupportStore {
    pub messages: Mutex<Vec<SupportMessage>>,
}

// POST /api/support - Submit a support request
#[post("/api/support")]
async fn submit_support(
    data: web::Data<SupportStore>,
    msg: web::Json<SupportMessage>,
) -> impl Responder {
    let mut messages = data.messages.lock().unwrap();
    messages.push(msg.into_inner());
    HttpResponse::Ok().json("Message received. Our support team will contact you soon.")
}

// GET /api/support - Retrieve all support requests (admin use)
#[get("/api/support")]
async fn get_support_messages(data: web::Data<SupportStore>) -> impl Responder {
    let messages = data.messages.lock().unwrap();
    HttpResponse::Ok().json(&*messages)
}

// Register routes in main.rs
pub fn config(cfg: &mut web::ServiceConfig) {
    cfg.service(submit_support).service(get_support_messages);
}
