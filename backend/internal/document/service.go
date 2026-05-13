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

func (s *Service) GetDocumentByID(id uuid.UUID) (*models.Document, error) {
	var doc models.Document
	if err := s.db.First(&doc, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &doc, nil
}

func (s *Service) UpdateDocument(id uuid.UUID, userID uuid.UUID, content []byte) (*models.Document, error) {
	var doc models.Document
	if err := s.db.First(&doc, "id = ? AND user_id = ?", id, userID).Error; err != nil {
		return nil, err
	}

	doc.Content = content

	if err := s.db.Save(&doc).Error; err != nil {
		return nil, err
	}

	return &doc, nil
}
