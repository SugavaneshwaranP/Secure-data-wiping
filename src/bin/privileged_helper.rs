// src/bin/privileged_helper.rs
use clap::Parser;
use serde_json::json;
use std::io::{BufRead, BufReader, Write};
use std::process::{Command, Stdio};

#[derive(Parser, Debug)]
#[command(name = "privileged_helper")]
struct Args {
    /// Raw device path (e.g. /dev/sdb)
    #[arg(long)]
    device: String,

    /// Method: dd_zero | dd_random | blkdiscard | hdparm_erase
    #[arg(long, default_value = "dd_zero")]
    method: String,

    /// Dry-run: do not perform destructive write
    #[arg(long, default_value_t = true)]
    dry_run: bool,

    /// Optional passes (for dd_random / shred)
    #[arg(long)]
    passes: Option<u8>,
}

fn emit(obj: serde_json::Value) {
    // Print JSON line to stdout, flush immediately.
    println!("{}", obj.to_string());
    let _ = std::io::stdout().flush();
}

fn run_and_forward(mut cmd: Command) -> anyhow::Result<i32> {
    // spawn child with stderr piped (dd writes progress on stderr)
    cmd.stderr(Stdio::piped());
    let mut child = cmd.spawn()?;
    if let Some(stderr) = child.stderr.take() {
        let reader = BufReader::new(stderr);
        for line in reader.lines() {
            if let Ok(l) = line {
                // wrap line in JSON and emit
                emit(json!({"stage":"progress","message": l}));
            }
        }
    }
    let status = child.wait()?;
    Ok(status.code().unwrap_or(-1))
}

fn main() -> anyhow::Result<()> {
    let args = Args::parse();

    // Safety: basic validation to avoid accidental wipe of root disk in dev
    if !args.device.starts_with("/dev/") {
        emit(json!({"stage":"error","message":"device path must start with /dev/"}));
        std::process::exit(1);
    }

    emit(json!({"stage":"start","method": args.method, "device": args.device, "dry_run": args.dry_run}));

    if args.dry_run {
        emit(json!({"stage":"dry-run","message":"Dry run — no destructive action performed"}));
        emit(json!({"stage":"done","success": true}));
        return Ok(());
    }

    let res = match args.method.as_str() {
        "dd_zero" => {
            // dd if=/dev/zero of=/dev/sdX bs=8M status=progress conv=fsync
            let mut cmd = Command::new("dd");
            cmd.arg("if=/dev/zero")
               .arg(format!("of={}", args.device))
               .arg("bs=8M")
               .arg("status=progress")
               .arg("conv=fsync");
            run_and_forward(cmd)?
        }
        "dd_random" => {
            // dd if=/dev/urandom of=/dev/sdX ...
            let mut cmd = Command::new("dd");
            cmd.arg("if=/dev/urandom")
               .arg(format!("of={}", args.device))
               .arg("bs=8M")
               .arg("status=progress")
               .arg("conv=fsync");
            run_and_forward(cmd)?
        }
        "blkdiscard" => {
            // blkdiscard /dev/sdX
            let mut cmd = Command::new("blkdiscard");
            cmd.arg(&args.device);
            run_and_forward(cmd)?
        }
        "hdparm_erase" => {
            // Note: THIS REQUIRES hdparm and proper drive support; user must supply a real password in production.
            // We'll use a quick flow: set security password 'pass' then erase. This is demo — be careful.
            // For robust implementation ask for secure password / HSM.
            let pass = "0000"; // placeholder — in production don't hardcode
            let mut set_cmd = Command::new("hdparm");
            set_cmd.arg("--user-master").arg("u")
                   .arg("--security-set-pass").arg(pass)
                   .arg(&args.device);
            let code1 = run_and_forward(set_cmd)?;
            if code1 != 0 {
                emit(json!({"stage":"error","message":"hdparm security-set-pass failed"}));
                std::process::exit(1);
            }
            let mut erase_cmd = Command::new("hdparm");
            erase_cmd.arg("--user-master").arg("u")
                     .arg("--security-erase").arg(pass)
                     .arg(&args.device);
            run_and_forward(erase_cmd)?
        }
        _ => {
            emit(json!({"stage":"error","message":"unknown method"}));
            std::process::exit(1);
        }
    };

    if res == 0 {
        emit(json!({"stage":"done","success": true}));
        Ok(())
    } else {
        emit(json!({"stage":"done","success": false, "code": res}));
        std::process::exit(1);
    }
}
