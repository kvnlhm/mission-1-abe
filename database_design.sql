-- ERD Database Schema for Online Learning Platform
-- Created based on entities: User, Produk/Kelas, Kelas Saya, Kategori Kelas, Tutor, 
-- Modul Kelas, Material, Pretest, Pembayaran, Order, Review

-- =============================================
-- TABLES
-- =============================================

-- Users table (main user accounts)
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'tutor', 'admin') NOT NULL DEFAULT 'student',
    full_name VARCHAR(100),
    phone_number VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    verification_token VARCHAR(255) DEFAULT NULL,
    is_verified TINYINT(1) DEFAULT 0
);

-- Categories table for class categorization
CREATE TABLE kategori_kelas (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tutors table (extended from users)
CREATE TABLE tutors (
    tutor_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT UNIQUE NOT NULL,
    bio TEXT,
    expertise VARCHAR(255),
    rating DECIMAL(3,2) DEFAULT 0.00,
    experience_years INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Products/Classes table
CREATE TABLE produk_kelas (
    class_id INT PRIMARY KEY AUTO_INCREMENT,
    class_name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    tutor_id INT NOT NULL,
    category_id INT NOT NULL,
    difficulty_level ENUM('beginner', 'intermediate', 'advanced') DEFAULT 'beginner',
    duration_hours INT DEFAULT 0,
    thumbnail_url VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tutor_id) REFERENCES tutors(tutor_id) ON DELETE RESTRICT,
    FOREIGN KEY (category_id) REFERENCES kategori_kelas(category_id) ON DELETE RESTRICT
);

-- Class Modules table
CREATE TABLE modul_kelas (
    module_id INT PRIMARY KEY AUTO_INCREMENT,
    class_id INT NOT NULL,
    module_name VARCHAR(200) NOT NULL,
    description TEXT,
    order_index INT NOT NULL,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (class_id) REFERENCES produk_kelas(class_id) ON DELETE CASCADE,
    UNIQUE KEY unique_module_order (class_id, order_index)
);

-- Materials table (summaries, videos, quizzes)
CREATE TABLE materials (
    material_id INT PRIMARY KEY AUTO_INCREMENT,
    module_id INT NOT NULL,
    material_type ENUM('rangkuman', 'video', 'quiz') NOT NULL,
    title VARCHAR(200) NOT NULL,
    content_url VARCHAR(255),
    text_content TEXT,
    duration_minutes INT DEFAULT 0,
    order_index INT NOT NULL DEFAULT 0,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (module_id) REFERENCES modul_kelas(module_id) ON DELETE CASCADE
);

-- Pretests table
CREATE TABLE pretests (
    pretest_id INT PRIMARY KEY AUTO_INCREMENT,
    class_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    passing_score INT DEFAULT 70,
    time_limit_minutes INT DEFAULT 30,
    is_mandatory BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (class_id) REFERENCES produk_kelas(class_id) ON DELETE CASCADE
);

-- Pretest Questions table
CREATE TABLE pretest_questions (
    question_id INT PRIMARY KEY AUTO_INCREMENT,
    pretest_id INT NOT NULL,
    question_text TEXT NOT NULL,
    question_type ENUM('multiple_choice', 'true_false', 'essay') DEFAULT 'multiple_choice',
    order_index INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pretest_id) REFERENCES pretests(pretest_id) ON DELETE CASCADE
);

-- Pretest Options table (for multiple choice questions)
CREATE TABLE pretest_options (
    option_id INT PRIMARY KEY AUTO_INCREMENT,
    question_id INT NOT NULL,
    option_text VARCHAR(255) NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    order_index INT NOT NULL,
    FOREIGN KEY (question_id) REFERENCES pretest_questions(question_id) ON DELETE CASCADE
);

-- Orders table
CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'completed', 'cancelled', 'refunded') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE RESTRICT
);

-- Order Items table (for multiple classes in one order)
CREATE TABLE order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    class_id INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES produk_kelas(class_id) ON DELETE RESTRICT,
    UNIQUE KEY unique_order_class (order_id, class_id)
);

-- Payments table
CREATE TABLE pembayaran (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('credit_card', 'bank_transfer', 'e_wallet', 'other') NOT NULL,
    payment_gateway VARCHAR(50),
    transaction_id VARCHAR(100),
    status ENUM('success', 'failed', 'pending', 'refunded') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE RESTRICT
);

-- My Classes / Enrollments table
CREATE TABLE kelas_saya (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    class_id INT NOT NULL,
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completion_status ENUM('not_started', 'in_progress', 'completed') DEFAULT 'not_started',
    progress_percentage DECIMAL(5,2) DEFAULT 0.00,
    last_accessed TIMESTAMP NULL,
    certificate_issued BOOLEAN DEFAULT FALSE,
    certificate_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES produk_kelas(class_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_class (user_id, class_id)
);

-- Reviews table
CREATE TABLE reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    class_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    review_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_approved BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES produk_kelas(class_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_class_review (user_id, class_id)
);

-- Progress tracking table
CREATE TABLE user_progress (
    progress_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    material_id INT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    completion_date TIMESTAMP NULL,
    time_spent_minutes INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (material_id) REFERENCES materials(material_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_material (user_id, material_id)
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_tutors_user_id ON tutors(user_id);
CREATE INDEX idx_produk_kelas_tutor_id ON produk_kelas(tutor_id);
CREATE INDEX idx_produk_kelas_category_id ON produk_kelas(category_id);
CREATE INDEX idx_produk_kelas_is_active ON produk_kelas(is_active);
CREATE INDEX idx_modul_kelas_class_id ON modul_kelas(class_id);
CREATE INDEX idx_materials_module_id ON materials(module_id);
CREATE INDEX idx_materials_type ON materials(material_type);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_pembayaran_order_id ON pembayaran(order_id);
CREATE INDEX idx_pembayaran_status ON pembayaran(status);
CREATE INDEX idx_kelas_saya_user_id ON kelas_saya(user_id);
CREATE INDEX idx_kelas_saya_class_id ON kelas_saya(class_id);
CREATE INDEX idx_reviews_class_id ON reviews(class_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_material_id ON user_progress(material_id);

-- =============================================
-- VIEWS FOR COMMON QUERIES
-- =============================================

-- View for class details with tutor and category information
CREATE VIEW class_details AS
SELECT 
    pk.class_id,
    pk.class_name,
    pk.description,
    pk.price,
    pk.difficulty_level,
    pk.duration_hours,
    pk.thumbnail_url,
    pk.is_active,
    pk.created_at,
    u.username as tutor_username,
    u.full_name as tutor_name,
    t.bio as tutor_bio,
    t.expertise as tutor_expertise,
    t.rating as tutor_rating,
    kk.category_name,
    kk.description as category_description
FROM produk_kelas pk
JOIN tutors t ON pk.tutor_id = t.tutor_id
JOIN users u ON t.user_id = u.user_id
JOIN kategori_kelas kk ON pk.category_id = kk.category_id;

-- View for user enrollment details
CREATE VIEW user_enrollments AS
SELECT 
    ks.enrollment_id,
    ks.user_id,
    ks.class_id,
    ks.enrollment_date,
    ks.completion_status,
    ks.progress_percentage,
    ks.last_accessed,
    ks.certificate_issued,
    pk.class_name,
    pk.price,
    u.username,
    u.full_name,
    tutor_user.full_name as tutor_name
FROM kelas_saya ks
JOIN produk_kelas pk ON ks.class_id = pk.class_id
JOIN users u ON ks.user_id = u.user_id
JOIN tutors t ON pk.tutor_id = t.tutor_id
JOIN users tutor_user ON t.user_id = tutor_user.user_id;

-- =============================================
-- SAMPLE DATA (Optional)
-- =============================================

-- Insert sample categories
INSERT INTO kategori_kelas (category_name, description) VALUES
('Programming', 'Learn various programming languages and frameworks'),
('Design', 'UI/UX and graphic design courses'),
('Business', 'Business and entrepreneurship skills'),
('Marketing', 'Digital marketing and sales strategies');

-- Insert sample users
INSERT INTO users (username, email, password, role, full_name) VALUES
('john_student', 'john@example.com', 'hashed_password', 'student', 'John Student'),
('jane_tutor', 'jane@example.com', 'hashed_password', 'tutor', 'Jane Tutor'),
('admin_user', 'admin@example.com', 'hashed_password', 'admin', 'Admin User');

-- Insert sample tutors
INSERT INTO tutors (user_id, bio, expertise, rating) VALUES
(2, 'Experienced web developer with 5+ years in React and Node.js', 'Web Development, React, Node.js', 4.8);

-- Insert sample classes
INSERT INTO produk_kelas (class_name, description, price, tutor_id, category_id, difficulty_level, duration_hours) VALUES
('React Fundamentals', 'Learn the basics of React.js and build modern web applications', 99.99, 1, 1, 'beginner', 20),
('Advanced Node.js', 'Master Node.js and build scalable backend applications', 149.99, 1, 1, 'advanced', 30);

-- Insert sample enrollments
INSERT INTO kelas_saya (user_id, class_id, completion_status, progress_percentage) VALUES
(1, 1, 'in_progress', 45.50);
