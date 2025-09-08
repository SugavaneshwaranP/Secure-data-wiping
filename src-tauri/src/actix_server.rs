use actix_web::{App, HttpServer, web};
use std::sync::Mutex;

pub mod logs;
mod notifications;
mod support;

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let log_state = web::Data::new(logs::AppState {
        logs: Mutex::new(Vec::new()),
    });

    let notif_state = web::Data::new(notifications::AppState {
        notifications: Mutex::new(Vec::new()),
    });

    let support_state = web::Data::new(support::SupportStore {
        messages: Mutex::new(Vec::new()),
    });

    HttpServer::new(move || {
        App::new()
            .app_data(log_state.clone())
            .app_data(notif_state.clone())
            .app_data(support_state.clone())
            .configure(logs::config)
            .configure(notifications::config)
            .configure(support::config)
    })
    .bind(("127.0.0.1", 8080))?
    .run()
    .await
}
