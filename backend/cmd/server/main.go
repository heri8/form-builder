package main

import (
	"log"

	"github.com/gin-gonic/gin"
	"github.com/herisetiawan/form-builder/backend/internal/auth"
	"github.com/herisetiawan/form-builder/backend/internal/config"
	"github.com/herisetiawan/form-builder/backend/internal/database"
	"github.com/herisetiawan/form-builder/backend/internal/document"
	"github.com/herisetiawan/form-builder/backend/internal/middleware"
	"github.com/herisetiawan/form-builder/backend/internal/models"
	"github.com/herisetiawan/form-builder/backend/internal/template"
	"github.com/joho/godotenv"
)

func main() {
	// Load .env file if exists
	err := godotenv.Load()
	if err != nil {
		log.Println("No .env file found, using environment variables or defaults")
	}

	cfg := config.Load()
	db := database.Init(cfg)

	// Auto Migration
	err = db.AutoMigrate(&models.User{}, &models.FormTemplate{}, &models.Document{})
	if err != nil {
		log.Fatalf("Failed to migrate database: %v", err)
	}

	r := gin.Default()

	// CORS Middleware
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	// Initialize Services & Handlers
	authService := auth.NewService(db, cfg)
	authHandler := auth.NewHandler(authService)

	templateService := template.NewService(db)
	templateHandler := template.NewHandler(templateService)

	documentService := document.NewService(db)
	documentHandler := document.NewHandler(documentService)

	// Register Public Routes
	authHandler.RegisterRoutes(r)

	// Register Protected Routes
	protected := r.Group("/api")
	protected.Use(middleware.AuthMiddleware(authService))
	templateHandler.RegisterRoutes(r.Group("/api"), protected)
	{
		documentHandler.RegisterRoutes(protected)
	}

	// Health Check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	log.Printf("Server starting on :8080")
	if err := r.Run(":8080"); err != nil {
		log.Fatalf("Failed to run server: %v", err)
	}
}
