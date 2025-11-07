# SVM Interactive Tutorial

**Author:** Haider Amin  
**Date:** November 2025  
**Course:** Web Development - Project 2

## Project Description

An interactive educational web application that teaches Support Vector Machines (SVMs) through immersive 3D visualizations and hands-on learning. This project combines machine learning concepts with interactive web technologies to create an engaging tutorial experience that helps students understand complex ML algorithms through visual demonstrations.

The application features a pixel art theme with light/dark mode support, making learning both fun and accessible. Users progress through three carefully designed lessons that build upon each other, from basic linear classification to advanced kernel transformations.

Note : AI assistance used for documentation, general error correction and implementation.

## Project Objective

To create an educational platform that demystifies Support Vector Machines by:
- Providing interactive 3D visualizations of SVM concepts
- Teaching mathematical foundations through progressive lessons
- Demonstrating the kernel trick for non-linear classification
- Offering hands-on experimentation with real ML algorithms
- Making machine learning accessible and engaging for learners

## 👥 User Personas

### 1. **Alex - The Computer Science Student**
- **Age:** 21
- **Background:** Junior CS major taking Machine Learning course
- **Goals:** Understand SVMs for upcoming exam, visualize complex concepts
- **Pain Points:** Textbooks are too theoretical, struggles with hyperplane geometry
- **How This App Helps:** Interactive 3D visualizations make abstract concepts concrete

### 2. **Dr. Sarah - The Educator**
- **Age:** 38
- **Background:** University professor teaching Data Science
- **Goals:** Find engaging teaching materials, help students grasp ML concepts
- **Pain Points:** Students lose interest in pure lecture, need interactive demos
- **How This App Helps:** Can use as in-class demonstration tool or assign as homework

### 3. **Marcus - The Self-Taught Developer**
- **Age:** 28
- **Background:** Web developer learning ML to transition into AI
- **Goals:** Build portfolio projects, understand ML fundamentals
- **Pain Points:** Online courses move too fast, needs hands-on practice
- **How This App Helps:** Self-paced learning with immediate visual feedback

## 📖 User Stories

### Story 1: Understanding Linear Separation
*"As a student learning about SVMs, I want to see how a hyperplane separates two classes of data, so that I can understand what a decision boundary actually looks like in practice."*

**Acceptance Criteria:**
- Generate linearly separable 2D dataset
- Train SVM and visualize decision boundary
- See support vectors highlighted with visual indicators
- View margin boundaries alongside the hyperplane

### Story 2: Exploring Margin Maximization
*"As someone studying optimization, I want to understand how SVMs maximize margins, so that I can appreciate why SVMs are more robust than other classifiers."*

**Acceptance Criteria:**
- Generate overlapping dataset with some misclassifications
- Visualize both upper and lower margin boundaries
- See mathematical equations explaining margin width
- Understand the trade-off between margin width and classification errors

### Story 3: Mastering the Kernel Trick
*"As an ML practitioner, I want to see how the kernel trick transforms non-linear problems, so that I can know when to apply it in real-world scenarios."*

**Acceptance Criteria:**
- Generate circular pattern that's not linearly separable in 2D
- Apply RBF kernel transformation to lift data into 3D space
- Rotate 3D visualization to see separation from different angles
- Understand the mathematical transformation with equations

## Project Structure

```
Project2 Attempt3/
├── backend/                    # Django Backend
│   ├── backend/               # Django project configuration
│   │   ├── settings.py       # Database, CORS, app settings
│   │   ├── urls.py           # URL routing
│   │   └── wsgi.py           # WSGI configuration
│   ├── svmapp/               # Main Django application
│   │   ├── models.py         # Database models (Experiment, DatasetMetadata)
│   │   ├── views.py          # API endpoints
│   │   ├── serializers.py    # DRF serializers
│   │   ├── data_generators.py # Dataset generation functions
│   │   └── urls.py           # App-specific routes
│   ├── manage.py             # Django management script
│   ├── requirements.txt      # Python dependencies
│   └── venv/                 # Virtual environment
│
├── frontend/                  # React Frontend
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Scene3D.jsx           # Main 3D visualization canvas
│   │   │   ├── DataPoints3D.jsx      # Renders data points as spheres
│   │   │   ├── SupportVectors3D.jsx  # Renders support vectors with glow
│   │   │   ├── Hyperplane3D.jsx      # 2D hyperplane visualization
│   │   │   ├── Hyperplane3D_Kernel.jsx # 3D kernel hyperplane mesh
│   │   │   ├── SVMTutorial.jsx       # Educational lesson content
│   │   │   ├── DataDisplay.jsx       # Dataset information display
│   │   │   └── SVMResults.jsx        # SVM training results display
│   │   ├── services/
│   │   │   └── api.js        # Axios API service layer
│   │   ├── App.jsx           # Main application component
│   │   ├── App.css           # Application styles
│   │   └── main.jsx          # React entry point
│   ├── index.html            # HTML template with pixel font
│   ├── package.json          # Node dependencies
│   └── vite.config.js        # Vite configuration
│
└── README.md                 # This file
```

## Database Schema

### PostgreSQL Database: `project2_db`

#### Table 1: `svmapp_experiment`
Stores complete experiment history including training parameters and results.

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL PRIMARY KEY | Unique experiment identifier |
| user_id | INTEGER FOREIGN KEY | References auth_user(id) |
| step | INTEGER | Tutorial step (1, 2, or 3) |
| kernel_type | VARCHAR(10) | Kernel used (linear/rbf) |
| C | DECIMAL | Regularization parameter |
| gamma | DECIMAL (nullable) | RBF kernel parameter |
| dataset_points | JSONB | Array of {x, y, label} objects |
| hyperplane_params | JSONB | {w1, w2, b} coefficients |
| support_vectors | JSONB | Array of support vector coordinates |
| margin_boundaries | JSONB | Upper and lower margin equations |
| transformed_points | JSONB (nullable) | 3D points after kernel transform |
| hyperplane_3d | JSONB (nullable) | {w1, w2, w3, b} for 3D plane |
| created_at | TIMESTAMP | Experiment creation time |

#### Table 2: `svmapp_datasetmetadata`
Stores metadata and statistics about generated datasets.

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL PRIMARY KEY | Unique metadata identifier |
| step | INTEGER | Tutorial step identifier |
| description | TEXT | Dataset description |
| num_samples | INTEGER | Number of data points |
| num_features | INTEGER | Feature dimensionality |
| class_distribution | JSONB | {class_0: count, class_1: count} |
| created_at | TIMESTAMP | Metadata creation time |

**Relationships:**
- Both tables relate to Django's built-in `auth_user` table through user_id
- One user can have many experiments (One-to-Many)
- Each step can have multiple metadata entries for different runs

## 🛠️ Technology Stack

### Backend
- **Framework:** Django 5.2.7 with Django REST Framework 3.16.1
- **Database:** PostgreSQL (project2_db)
- **ML Libraries:** scikit-learn 1.7.2, NumPy 2.3.4, SciPy 1.16.3
- **CORS:** django-cors-headers for frontend communication

### Frontend
- **Framework:** React 19.x with Vite build tool
- **3D Graphics:** Three.js with @react-three/fiber and @react-three/drei
- **HTTP Client:** Axios 1.8.0
- **Styling:** Custom CSS with pixel art theme
- **Font:** Press Start 2P (Google Fonts)

### Machine Learning Pipeline
1. **Data Generation:** NumPy-based synthetic dataset generators
2. **Training:** scikit-learn SVC (Support Vector Classifier)
3. **Kernel Transformation:** RBF (Radial Basis Function) kernel
4. **Visualization:** Real-time 3D rendering with React Three Fiber

## 🚀 How to Start the Project

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL 12+
- Git

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd "Project2 Attempt3"
```

### Step 2: Set Up PostgreSQL Database
```bash
# Open PostgreSQL command line
psql -U postgres

# Create database
CREATE DATABASE project2_db;

# Exit psql
\q
```

### Step 3: Set Up Backend
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure database in backend/settings.py (if needed)
# Update USER and PASSWORD to match your PostgreSQL credentials

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional, for admin access)
python manage.py createsuperuser

# Start Django development server
python manage.py runserver
```

Backend will run on: `http://localhost:8000`

### Step 4: Set Up Frontend
```bash
# Open new terminal (this is important), navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

Frontend will run on: `http://localhost:5173` (or next available port)

### Step 5: Access the Application
1. Open your browser and navigate to the frontend URL (e.g., `http://localhost:5173`)
2. Click "🚀 Start Learning" on the welcome screen
3. Follow the interactive tutorial through three lessons
4. Toggle light/dark mode with the ☀️/🌙 button in the top-right

## API Endpoints

### Dataset Generation
- **POST** `/api/dataset/<step>/`
  - Generates synthetic dataset for specified tutorial step
  - Returns: `{points: Array, metadata: Object}`

### SVM Training
- **POST** `/api/svm/train/`
  - Trains SVM on provided dataset
  - Body: `{points: Array, step: Number}`
  - Returns: `{hyperplane, support_vectors, margin_boundaries, training_time_ms}`

### Kernel Transformation
- **POST** `/api/svm/kernel-transform/`
  - Applies RBF kernel transformation to 2D data
  - Body: `{points: Array}`
  - Returns: `{transformed_points, hyperplane_3d, support_vectors}`

### Experiments History
- **GET** `/api/experiments/`
  - Retrieves all stored experiments for the user
  - Returns: Array of experiment objects

## 🎨 Features

### Interactive Learning
- ✅ Three progressive lessons (Linear → Overlapping → Non-linear)
- ✅ Step-by-step mathematical explanations
- ✅ Real-time SVM training and visualization
- ✅ 3D interactive scene with orbit controls

### Visual Components
- ✅ Data points rendered as colored spheres
- ✅ Support vectors with glowing effect
- ✅ 2D hyperplane with margin boundaries
- ✅ 3D decision surface mesh for kernel trick
- ✅ Animated loading states

### User Experience
- ✅ Pixel art retro theme
- ✅ Light/Dark mode toggle
- ✅ Responsive design
- ✅ Clear tutorial progression
- ✅ Educational content with LaTeX-style equations

## Testing the Application

### Test Step 1: Linear Separation
1. Click "Step 1: Linear Separable"
2. Dataset generates automatically
3. Click "🎯 Train SVM"
4. Observe yellow decision boundary and margin lines
5. Notice glowing support vectors

### Test Step 2: Overlapping Classes
1. Click "Step 2: Overlapping Classes"
2. Generate dataset
3. Train SVM
4. See how SVM handles overlapping points
5. Read about soft margins in the lesson

### Test Step 3: Kernel Trick
1. Click "Step 3: Circular Pattern"
2. Generate circular dataset
3. Train SVM (shows 2D view)
4. Click "🔮 Apply Kernel Trick"
5. Watch transformation to 3D space
6. Rotate 3D scene to see separation

## 📝 Development Notes

### Key Design Decisions
- **Backend as Single Source of Truth:** All ML computations happen server-side
- **JSON Storage:** Flexible JSONB fields for storing arrays and objects
- **Component-Based Architecture:** Reusable React components for 3D elements
- **Progressive Disclosure:** Lessons build complexity gradually

### Performance Optimizations
- Memoized geometry calculations in 3D components
- Efficient BufferGeometry for large point clouds
- Lazy loading of kernel transformation (only on Step 3)

## 🐛 Troubleshooting

### Backend Issues
**Database Connection Error:**
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Verify database exists
psql -U postgres -l | grep project2_db
```

**Import Errors:**
```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Frontend Issues
**Port Already in Use:**
```bash
# Vite will automatically try the next port (5174, 5175, etc.)
# Or kill the process using the port
lsof -ti:5173 | xargs kill
```

**3D Scene Not Rendering:**
- Check browser console for WebGL errors
- Ensure graphics drivers are up to date
- Try a different browser

## 📚 Educational Value

This project demonstrates:
1. **Full-Stack Development:** Django REST API + React SPA
2. **Machine Learning Integration:** Real scikit-learn models
3. **3D Graphics Programming:** Three.js and WebGL
4. **Database Design:** Relational schema with JSON flexibility
5. **Educational Design:** Progressive learning with visual feedback

## 🎓 Learning Outcomes

Students who complete this tutorial will understand:
- How SVMs find optimal decision boundaries
- The mathematical concept of margin maximization
- Why support vectors are the only critical data points
- How the kernel trick solves non-linear problems
- The geometry of hyperplanes in 2D and 3D space

## 📄 License

This project is created for educational purposes as part of a web development course.

## 🙏 Acknowledgments

- Scikit-learn documentation for SVM implementation guidance
- Three.js community for 3D rendering resources
- Press Start 2P font by CodeMan38
- React Three Fiber documentation and examples

---

**Note:** This application is designed for educational purposes and uses synthetic datasets. For production ML applications, additional features like model persistence, hyperparameter tuning UI, and real dataset uploads would be recommended.
