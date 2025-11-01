# Typing Speed Test Application

A full-stack web application for testing and improving typing speed and accuracy. Built with React frontend and Spring Boot backend.

## Features

- **Real-time Typing Test**: Interactive typing interface with live feedback
- **Multiple Text Passages**: Random selection from various categories and difficulty levels
- **Performance Metrics**: WPM (Words Per Minute) and accuracy calculations
- **Leaderboard**: Compete with other users and view top scores
- **User Statistics**: Track personal progress and test history
- **Responsive Design**: Works on desktop and mobile devices
- **RESTful API**: Well-documented backend endpoints

## Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.x**
- **Spring Data JPA**
- **H2 Database** (in-memory for development)
- **Maven** for dependency management
- **Lombok** for boilerplate reduction

### Frontend
- **React 18**
- **React Router DOM v6**
- **Axios** for HTTP requests
- **CSS3** with responsive design
- **Create React App**

## Prerequisites

- **Java 17** or higher
- **Node.js** 16.x or higher
- **npm** or **yarn**

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

4. The backend will start on `http://localhost:8080`

5. Access H2 Console (for development):
   - URL: `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:testdb`
   - Username: `sa`
   - Password: `password`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The frontend will start on `http://localhost:3000`

## API Endpoints

### Text Endpoints
- `GET /api/texts/random` - Get a random text passage

### Result Endpoints
- `POST /api/results` - Save a typing test result
- `GET /api/results/leaderboard` - Get top 10 results
- `GET /api/results/user/{userName}` - Get results for a specific user

## Project Structure

```
typing-app/
├── backend/
│   ├── src/main/java/com/typingapp/
│   │   ├── TypingAppApplication.java
│   │   ├── config/CorsConfig.java
│   │   ├── controller/
│   │   ├── model/
│   │   ├── repository/
│   │   ├── service/
│   │   └── dto/
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql
│   └── pom.xml
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env
├── .gitignore
└── README.md
```

## Usage

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Click "Start Typing Test" to begin
4. Type the displayed text as quickly and accurately as possible
5. View your results and optionally save them
6. Check the leaderboard and your personal statistics

## Database Schema

### text_passages
- `id` (Long, Primary Key)
- `content` (Text)
- `difficulty` (String: EASY, MEDIUM, HARD)
- `category` (String)

### typing_results
- `id` (Long, Primary Key)
- `user_name` (String)
- `wpm` (Double)
- `accuracy` (Double)
- `time_taken` (Integer)
- `text_id` (Long, Foreign Key)
- `created_at` (Timestamp)

## Future Improvements

- User authentication and registration
- More text categories and difficulty levels
- Typing test customization (time limits, text length)
- Progress charts and analytics
- Social features (challenges, achievements)
- Mobile app version
- Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Screenshots

*Add screenshots of the application here*

---

**Note**: This is a portfolio project demonstrating full-stack development skills with modern web technologies.