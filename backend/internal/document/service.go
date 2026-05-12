package document

import (
	"github.com/google/uuid"
	"github.com/herisetiawan/form-builder/backend/internal/models"
	"gorm.io/gorm"
)

type Service struct {
	db *gorm.DB
}

func NewService(db *gorm.DB) *Service {
	return &Service{db: db}
}

func (s *Service) SubmitDocument(userID uuid.UUID, templateID uuid.UUID, content []byte) (*models.Document, error) {
	doc := &models.Document{
		UserID:     userID,
		TemplateID: templateID,
		Content:    content,
	}

	if err := s.db.Create(doc).Error; err != nil {
		return nil, err
	}

	return doc, nil
}

func (s *Service) GetDocuments(userID uuid.UUID) ([]models.Document, error) {
	var docs []models.Document
	if err := s.db.Where("user_id = ?", userID).Find(&docs).Error; err != nil {
		return nil, err
	}
	return docs, nil
}
