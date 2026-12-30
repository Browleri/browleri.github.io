# Raspberry Pi Pi-hole Server

Network-wide ad blocking and DNS filtering using **Pi-hole** on a **Raspberry Pi 3B+**.

## Overview

This project documents my home **Pi-hole** setup running on a **Raspberry Pi 3B+**.

The Raspberry Pi acts as an **always-on DNS sinkhole**, blocking ads and trackers for all devices on the local network.  
The setup is designed with **durability and power-loss resilience** in mind, after experiencing SD card corruption caused by an unexpected shutdown.

The repository also serves as a foundation for future home-server and sensor projects.

---

## Hardware

* Raspberry Pi 3B+
* Wired Ethernet connection
* MicroSD card (OS only)
* USB flash drive (Pi-hole data)

---

## Software

* Raspberry Pi OS (Lite)
* Pi-hole
* SSH (key-based authentication)

---

## Storage & Reliability Design

This setup intentionally separates system and application data to minimise SD card wear and reduce corruption risk.

### MicroSD card
* Raspberry Pi OS (root filesystem)
* Boot partition
* Minimal write activity

### USB flash drive
* Pi-hole configuration and databases:
  * `/etc/pihole`
  * `/etc/dnsmasq.d`
* Optional backups

Pi-hole directories are **symlinked** to the USB drive so that:
- Write-heavy data is kept off the SD card
- The system can still boot if the USB drive is temporarily missing
- Recovery is fast if the SD card needs re-imaging

### Logging
* Pi-hole's query database (`pihole-FTL.db`, about 1 GB with 91 days of history) is on the USB drive, so the largest and busiest file stays off the SD card
* Plain-text logs, including `/var/log/pihole/`, and the systemd journal remain on the SD card; they rotate daily and are small next to the query database
* Swap uses zram (compressed RAM), so swapping does not write to the card

---

## Network Setup

* **Static IP:** `192.168.101.12`
* Pi-hole configured as the primary DNS server
* DNS resolution handled by Pi-hole (`dnsmasq`)
* Pi-hole also serves DHCP for the LAN and hands itself out as the DNS server

---

## Features

* Network-wide ad & tracker blocking
* DNS query logging and statistics
* Web-based admin interface
* Low power consumption
* Headless operation
* Reduced SD card wear
* Improved resilience against sudden power loss

---

## Access

### Web Admin UI
```
http://192.168.101.12/admin
```

### SSH
Key-based authentication enabled.

```bash
ssh marttik@192.168.101.12
```

--- 

## Operational Notes

* Pi-hole CLI commands are intended to be run with sudo
* USB mounts use nofail to avoid boot failures; services that need the drive stop instead of writing to the card if it is missing
* The Pi backs up nightly with restic to a repository on another machine
* In case of SD card failure:
  - Reflash Raspberry Pi OS
  - Reattach USB drive
  - Restore symlinks
  - Pi-hole configuration is preserved

## Extensions

Since this setup was first written:

* Indoor air quality monitoring with time-series storage and a dashboard: [Airthings Monitor](https://github.com/Browleri/airthings-monitor) runs on the same Pi and stores its data on the USB drive
* Nightly backups of the Pi-hole configuration and the sensor database
* Secure remote access over a WireGuard VPN, whose clients use Pi-hole for DNS

Still planned:

* Sensor hub for multiple rooms
* Safe shutdown / UPS integration

## Notes

This repository focuses on **configuration, documentation, and future experiments** rather than Pi-hole installation instructions, which are available on the official Pi-hole site.
