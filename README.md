# 🏙️ NYC Airbnb Room Type Predictor | End-to-End Machine Learning

An end-to-end machine learning application that predicts Airbnb listing room types in New York City based on geographical, pricing, availability, and host-related features.

The project integrates a trained machine learning classification pipeline with a FastAPI backend and a responsive web interface developed using HTML, CSS, and JavaScript. Both the frontend and backend are deployed on Render, providing a publicly accessible machine learning application.

## 🚀 Live Demo

**[Launch NYC Airbnb Room Type Predictor](https://nyc-airbnb-room-type-predictor-1-y6vx.onrender.com)**

## Project Overview

The objective of this project is to develop a machine learning system capable of predicting the room type of an Airbnb listing based on its characteristics.

The application uses supervised machine learning to classify listings into room categories such as:

- Entire home/apartment
- Private room
- Shared room

This project demonstrates the complete machine learning development lifecycle, from data preprocessing and model development to API integration and cloud deployment.

## Key Features

- Supervised machine learning classification
- Numerical and categorical feature processing
- Serialized machine learning preprocessing and prediction pipeline
- Real-time room type predictions
- Class probability estimation
- RESTful API developed using FastAPI
- Input validation using Pydantic
- Interactive HTML, CSS, and JavaScript frontend
- Frontend and backend communication through HTTP requests
- Cloud deployment on Render

## Input Features

The machine learning model uses the following ten input features:

| Feature | Description |
|---|---|
| `latitude` | Geographical latitude |
| `longitude` | Geographical longitude |
| `price` | Listing price per night |
| `minimum_nights` | Minimum booking duration |
| `number_of_reviews` | Total number of reviews |
| `reviews_per_month` | Average monthly reviews |
| `calculated_host_listings_count` | Number of listings managed by the host |
| `availability_365` | Number of available days per year |
| `neighbourhood_group` | NYC borough |
| `neighbourhood` | Specific neighbourhood |

## Machine Learning Methodology

### 1. Data Preprocessing

Airbnb listing data is prepared for supervised machine learning using numerical and categorical features.

### 2. Feature Engineering

Geographical, pricing, host activity, review, and availability-related features are used to represent the characteristics of Airbnb listings.

### 3. Model Development

A supervised machine learning classification pipeline is developed using Scikit-learn to predict the room type associated with a given listing.

### 4. Model Serialization

The trained machine learning pipeline is serialized using Joblib and stored as `Model_Pipeline.pkl`.

This enables the deployed backend to perform predictions without retraining the model for each request.

### 5. API Development

FastAPI provides a REST API endpoint that receives listing information, validates the input using Pydantic, converts it into a Pandas DataFrame, and passes it to the trained machine learning pipeline.

### 6. Frontend Development

An interactive web interface is developed using HTML, CSS, and JavaScript, allowing users to enter listing information and receive predictions without directly interacting with the API.

### 7. Cloud Deployment

Both the FastAPI backend and the web frontend are independently deployed on Render.

## System Architecture

```text
                  User
                    |
                    v
          Web Application
        HTML / CSS / JavaScript
            Render Cloud
                    |
              HTTP Request
                    |
                    v
             FastAPI Backend
              Render Cloud
                    |
                    v
         Pydantic Input Validation
                    |
                    v
           Pandas DataFrame
                    |
                    v
       Trained ML Classification
              Pipeline
                    |
          +---------+---------+
          |                   |
      Room Type          Prediction
      Prediction         Probabilities
          |                   |
          +---------+---------+
                    |
                    v
           Frontend Interface
```

## Technology Stack

| Category | Technology |
|---|---|
| Programming Language | Python 3.12.7 |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas |
| Model Serialization | Joblib |
| Backend Framework | FastAPI |
| Data Validation | Pydantic |
| Application Server | Uvicorn |
| Frontend | HTML5, CSS3, JavaScript |
| API Communication | REST API, JSON |
| Environment Management | Python venv, pip |
| Version Control | Git, GitHub |
| Cloud Deployment | Render |

## API Documentation

### Prediction Endpoint

**Method:** `POST`

**Endpoint:** `/predict`

### Example Request

```json
{
  "latitude": 40.7536,
  "longitude": -73.9832,
  "price": 150,
  "minimum_nights": 2,
  "number_of_reviews": 45,
  "reviews_per_month": 1.5,
  "calculated_host_listings_count": 1,
  "availability_365": 180,
  "neighbourhood_group": "Manhattan",
  "neighbourhood": "Midtown"
}
```

### Example Response

```json
{
  "Predicted_room_type": "Entire home/apt",
  "Probability": [
    0.85,
    0.12,
    0.03
  ]
}
```

The response values above are illustrative. Actual predictions depend on the trained model and supplied input features. Probability values follow the model's internal class ordering.

## Project Structure

```text
NYC-Airbnb-Room-Type-Predictor/
│
├── main.py                 # FastAPI backend
├── index.html              # Frontend interface
├── style.css               # Frontend styling
├── script.js               # Frontend logic and API requests
├── Model_Pipeline.pkl      # Trained ML pipeline
├── requirements.txt        # Python dependencies
├── .gitignore              # Git exclusion rules
└── README.md               # Project documentation
```

## Local Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Samra771/NYC-Airbnb-Room-Type-Predictor.git

cd NYC-Airbnb-Room-Type-Predictor
```

### 2. Create a Virtual Environment

Using Python 3.12.7:

```bash
python3.12 -m venv .venv
```

Activate the environment on macOS or Linux:

```bash
source .venv/bin/activate
```

### 3. Install Dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Start the FastAPI Backend

```bash
python -m uvicorn main:app --reload
```

Access the local API documentation:

http://127.0.0.1:8000/docs

### 5. Start the Frontend

Open a separate terminal and run:

```bash
python -m http.server 5500
```

Access the application:

http://localhost:5500

For local testing, ensure that the JavaScript frontend points to the local backend endpoint:

```text
http://127.0.0.1:8000/predict
```

## Project Dependencies

```text
fastapi==0.115.6
uvicorn[standard]==0.34.0
pydantic==2.10.4
pandas==2.2.3
scikit-learn==1.6.1
joblib==1.4.2
```

Python 3.12.7 is used to maintain compatibility with the pinned dependencies.

## Cloud Deployment

The application follows a decoupled frontend-backend architecture.

### Backend — Render

- FastAPI REST API
- Machine learning inference
- Pydantic input validation
- Python 3.12.7 runtime
- Uvicorn application server

### Frontend — Render

- HTML, CSS, and JavaScript web application
- HTTP communication with the deployed FastAPI backend
- Interactive prediction interface
- Publicly accessible website


## Author

**Samra Sana**

Machine Learning Researcher | PhD Researcher in Mathematics and Computer Science | AI & ML Engineering

Passionate about developing practical machine learning solutions that bridge mathematical research, artificial intelligence, and real-world industrial applications.

- [LinkedIn](https://www.linkedin.com/in/samra-sana-31aa10255)
- [GitHub](https://github.com/Samra771)

---

*This project demonstrates the integration of supervised machine learning, REST API development, frontend engineering, and cloud deployment within a complete end-to-end machine learning application.*