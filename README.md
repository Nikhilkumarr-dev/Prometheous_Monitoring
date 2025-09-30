# Node.js Application with Docker & Prometheus Monitoring

##  Overview
This project demonstrates a **containerized Node.js application** using **Docker** and orchestrated with **Docker Compose**. The stack is extended with **Prometheus** for monitoring and metrics collection.  

By combining multiple services into a single `docker-compose.yml`, we achieve a clean, reproducible, and production-like environment that can be started with just one command.  

---

##  Features
- **Node.js Backend App**  
  - Built with Express.js (or your framework).  
  - Environment variables managed securely.  
  - Hot-reload support in development mode.  

- **Dockerized Services**  
  - Each service packaged into its own container.  
  - Lightweight and reproducible builds.  

- **Prometheus Monitoring**  
  - Collects metrics from Node.js and Docker containers.  
  - Configured via `prometheus.yml`.  


- **Single Command Orchestration**  
  - One `docker-compose up` to run the full stack.  

---

## 📂 Project Structure
```bash
.
├── app/                   # Node.js application source code
│   ├── index.js
│   ├── package.json
│   └── ...
├── Dockerfile             # Dockerfile for Node.js app
├── docker-compose.yml     # Multi-container orchestration
├── prometheus/
│   └── prometheus.yml     # Prometheus configuration
└── README.md              # Project documentation
```
