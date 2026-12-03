# BusGo – Bus Travel Booking Management System

BusGo is a full-stack bus travel booking management system developed using Java, Spring Boot, MySQL, HTML, CSS, JavaScript, and Bootstrap 5.

It helps users manage bus bookings, passenger details, seat selection, ticket fares, and booking records through a simple web interface.

## Features

### 1. Dashboard
- View total bookings.
- View today's bookings.
- View recent booking records.
- Access booking management features.

### 2. Bus Booking
- Create new bus bookings.
- Automatically generate unique booking codes.
- Enter passenger details.
- Select travel date, source, and destination.
- Select bus and seat details.
- Calculate ticket fare automatically.

### 3. Seat Management
- Display available and booked seats.
- Select seats for booking.
- Prevent selection of already-booked seats.
- Support different seat types.

### 4. Booking Management
- View all booking records.
- Search bookings.
- Filter bookings by bus type, travel date, source, and destination.
- Edit booking details.
- Delete booking records.
- Export booking data to CSV.

### 5. Backend and API
- REST API development using Spring Boot.
- Controller, Service, Repository, Entity, and DTO layers.
- Database operations using Spring Data JPA.
- Booking validation and error handling.

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| MySQL | Database |
| HTML5 | Webpage structure |
| CSS3 | Styling |
| JavaScript | Frontend functionality |
| Bootstrap 5 | Responsive UI |
| Maven | Dependency management |
| Docker | Application containerization |
| Git & GitHub | Version control |

## Project Structure

```text
bus-travel-booking/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/bustravelbooking/
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       ├── entity/
│       │       ├── dto/
│       │       └── exception/
│       │
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html
│               ├── css/
│               └── js/
│
├── Dockerfile
├── pom.xml
├── .gitignore
└── README.md
```

## Requirements

- Java 21
- Maven
- MySQL Server
- IntelliJ IDEA (recommended)
- Docker (for containerized deployment)

## Local Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project in IntelliJ IDEA.

3. Create the MySQL database:

```sql
CREATE DATABASE bus_travel_booking_db;
```

4. Configure your database credentials in `application.properties`.

5. Reload Maven dependencies.

6. Run `BusTravelBookingApplication.java`.

7. Open the application:

```text
http://localhost:8080/
```

## Docker Setup

Build the Docker image:

```bash
docker build -t busgo .
```

Run the container:

```bash
docker run -p 8080:8080 busgo
```

Note: The application also needs a reachable MySQL database. Configure its connection settings before running the container.

## API Endpoints

Base URL:

```text
/api/v1/bus-bookings
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/bus-bookings` | Get all bookings |
| GET | `/api/v1/bus-bookings/{id}` | Get booking by ID |
| POST | `/api/v1/bus-bookings` | Create booking |
| PUT | `/api/v1/bus-bookings/{id}` | Update booking |
| DELETE | `/api/v1/bus-bookings/{id}` | Delete booking |

Additional endpoints may be available for searching, filtering, and dashboard statistics.

## Learning Outcomes

- Understanding Spring Boot application architecture.
- Developing RESTful APIs.
- Connecting Java applications with MySQL.
- Implementing CRUD operations.
- Building responsive web interfaces.
- Using Docker for application deployment.
- Managing source code with Git and GitHub.

## Project Purpose

This project was developed as a Computer Science and Engineering mini-project to demonstrate full-stack application development and database management.

---

**Project Name:** BusGo – Bus Travel Booking Management System  
**Backend:** Java 21 + Spring Boot  
**Frontend:** HTML, CSS, JavaScript, Bootstrap 5  
**Database:** MySQL

<img width="1912" height="916" alt="Screenshot 2026-12-01 094233" src="https://github.com/user-attachments/assets/b9b4b468-6f66-4f0c-bfe7-76ac687bd6d7" />

<img width="1777" height="832" alt="Screenshot 2026-12-01 110307" src="https://github.com/user-attachments/assets/dbe40c8e-e919-42ad-9b9c-8bb2325326c7" />

<img width="1662" height="662" alt="Screenshot 2026-12-01 110641" src="https://github.com/user-attachments/assets/c22f3ae4-678e-4ad6-a636-1f6609e9621c" />

<img width="1745" height="877" alt="Screenshot 2026-12-01 110913" src="https://github.com/user-attachments/assets/578feafd-60b9-4932-91d3-6a62c1dd4676" />


