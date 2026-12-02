# GeoFind – Location-Based Discovery Platform

GeoFind is a full-stack location-based discovery platform that helps users discover nearby places and services, explore locations on an interactive map, read and write reviews, and manage saved places.

The platform combines geospatial search, GraphQL APIs, caching, asynchronous event processing, and container monitoring to provide a scalable foundation for location-based discovery.

**Live Demo:** [GeoFind](https://geofind-six.vercel.app/)

**Backend:** [GeoFind API](https://geofind-api-5npw.onrender.com/)

**Source Code:** [GitHub Repository](https://github.com/Kartikbilagi23/Geofind)

---

## Features

- **Location-Based Discovery:** Discover nearby restaurants, cafes, hospitals, gyms, ATMs, pharmacies, hotels, and local services.
- **Geospatial Search:** Uses geohashing and Haversine distance calculations to identify nearby places.
- **Interactive Map:** Explore locations through an interactive map powered by Leaflet.
- **Authentication:** JWT-based authentication and protected user operations.
- **Reviews and Ratings:** Submit reviews, maintain ratings, and view aggregated place ratings.
- **Saved Places:** Save interesting places to revisit later.
- **Planned Events:** Organize planned activities associated with saved places.
- **Redis Caching:** Cache frequently requested data to reduce repeated database operations.
- **Kafka Integration:** Support asynchronous event processing through Kafka, with the ability to disable Kafka when unavailable.
- **Monitoring:** Expose application metrics for Prometheus and container resource metrics through cAdvisor.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| UI and Maps | React Router, Leaflet, React Leaflet |
| API | Node.js, Express, GraphQL, Apollo Server |
| Database | PostgreSQL, Prisma ORM |
| Authentication | JSON Web Tokens (JWT) |
| Caching | Redis |
| Event Streaming | Apache Kafka, KafkaJS |
| Containerization | Docker, Docker Compose |
| CI | GitHub Actions, Jenkins |
| Monitoring | Prometheus, cAdvisor, Dozzle |
| Deployment | Vercel, Render |

## Architecture

The application is divided into a React frontend, a GraphQL backend, and supporting infrastructure services.

```mermaid
flowchart TB
    U[User] --> F[React + TypeScript Frontend]
    F -->|GraphQL Requests| A[Node.js + Apollo Server]
    A -->|Prisma ORM| DB[(PostgreSQL)]
    A --> R[(Redis Cache)]
    A -->|Publish Events| K[Apache Kafka]
    K --> C[Kafka Consumer]
    C --> R

    A --> M[Prometheus Metrics :4003]
    M --> P[Prometheus]
    CA[cAdvisor] --> P
    D[Dozzle] -.->|Container Logs| A
```

### Request and data flow

1. Users interact with the React frontend.
2. The frontend communicates with the backend through GraphQL.
3. Apollo Server handles API requests and JWT-based authentication.
4. Prisma ORM manages PostgreSQL database operations.
5. Redis supports caching.
6. Kafka provides optional asynchronous event processing.
7. Prometheus collects application and cAdvisor metrics.

## Database Design

GeoFind uses PostgreSQL with Prisma ORM.

The main data models include:

| Model | Purpose |
|---|---|
| User | Stores user accounts and authentication-related data |
| Place | Stores location information, categories, and aggregated ratings |
| Review | Stores user reviews and ratings for places |
| SavedPlace | Maintains user-to-place saved relationships |
| PlannedEvent | Stores planned activities associated with saved places |

### Database optimizations

- Geohash indexing for location-based queries.
- Unique constraint on user and place combinations for reviews.
- Unique constraint on saved user-place combinations.
- Indexes for efficient review retrieval and planned-event queries.
- Cascading deletion for dependent review and saved-place records.

## Project Structure

```text
GeoFind/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── graphql/
│   │   ├── pages/
│   │   ├── types/
│   │   └── utils/
│   └── package.json
│
├── src/
│   ├── graphql/
│   │   ├── resolvers.js
│   │   └── typedefs.js
│   └── libs/
│       ├── consumer.js
│       ├── kafka.js
│       ├── producer.js
│       ├── promethus.js
│       └── redis.js
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── prometheus/
│   └── prometheus.yml
│
├── server.js
├── worker.js
├── Dockerfile
├── docker-compose.yml
└── JenkinsFile
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- PostgreSQL database
- Redis
- Git

Kafka is optional and can be enabled when required.

### 1. Clone the repository

```bash
git clone https://github.com/Kartikbilagi23/Geofind.git

cd Geofind
```

### 2. Install backend dependencies

```bash
npm ci
```

### 3. Install frontend dependencies

```bash
cd frontend
npm ci
cd ..
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=4002

DATABASE_URL=your_postgresql_connection_url
DIRECT_URL=your_direct_postgresql_connection_url

JWT_SECRET=your_secure_jwt_secret

REDIS_URL=redis://localhost:6379

KAFKA_ENABLED=false
KAFKA_BROKER=localhost:9092
```

**Important:**

- Replace the placeholder database URLs and JWT secret with your own values.
- `DATABASE_URL` and `DIRECT_URL` must point to your PostgreSQL database.
- Set `KAFKA_ENABLED=true` when a Kafka broker is configured and available.
- When using Docker Compose, the internal Kafka broker address is `kafka:9092`.
- Never commit `.env` files or production credentials.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

### 6. Start the backend

```bash
npm start
```

The backend runs on:

```text
http://localhost:4002/
```

The Prometheus metrics endpoint is available at:

```text
http://localhost:4003/metrics
```

### 7. Start the frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Vite starts the frontend development server. Configure the frontend GraphQL client to point to your running backend.

## Running with Docker

GeoFind includes a Dockerfile and Docker Compose configuration for running the backend and supporting infrastructure.

Start the services:

```bash
docker compose up --build -d
```

View running containers:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f
```

Stop the services:

```bash
docker compose down
```

### Infrastructure services

| Service | Port |
|---|---:|
| GeoFind API | 4002 |
| GeoFind Metrics | 4003 |
| Redis | 6379 |
| Kafka | 9092 |
| ZooKeeper | 2181 |
| Dozzle | 8081 |
| Prometheus | 9090 |
| cAdvisor | 8082 |

## CI/CD Pipeline

GeoFind uses GitHub Actions and Jenkins for continuous integration.

### GitHub Actions

The CI workflow validates pull requests through:

- Frontend checks
- Backend checks
- Docker image build

Required GitHub status checks protect the `main` branch before merging.

### Jenkins

The Jenkins pipeline performs the following stages:

1. Checkout source code.
2. Install backend dependencies.
3. Generate Prisma Client.
4. Validate backend JavaScript modules.
5. Build the frontend.

### Deployment

- Frontend deployment through Vercel.
- Backend deployment through Render.
- Production deployments are triggered through the hosting platforms' Git-based auto-deployment.

## Monitoring and Observability

GeoFind includes a monitoring stack to observe application and container performance.

### Prometheus

The backend exposes application metrics through:

```text
http://localhost:4003/metrics
```

Prometheus is configured to scrape:

- GeoFind application metrics.
- cAdvisor container metrics.

### cAdvisor

Collects container-level resource metrics, including CPU, memory, and filesystem usage.

Access the cAdvisor interface:

```text
http://localhost:8082/
```

### Dozzle

Provides a browser-based interface for viewing Docker container logs:

```text
http://localhost:8081/
```

### Prometheus UI

```text
http://localhost:9090/
```

## API

GeoFind uses GraphQL for frontend-backend communication.

The API schema and resolvers are maintained in:

```text
src/graphql/typedefs.js
src/graphql/resolvers.js
```

The frontend GraphQL client and operations are maintained in:

```text
frontend/src/graphql/
```

## Future Improvements

- Expand automated testing coverage.
- Improve geospatial query performance.
- Extend analytics and observability.
- Enhance location discovery and recommendation capabilities.

---

## Author

**Kartik Bilagi**

Computer Engineering Student | Full-Stack Developer

- GitHub: [Kartikbilagi23](https://github.com/Kartikbilagi23)
- LinkedIn: [Kartik Bilagi](https://www.linkedin.com/)

---

*GeoFind — Discover places. Explore nearby.*
