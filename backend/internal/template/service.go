package template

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

func (s *Service) CreateTemplate(userID uuid.UUID, title string, structure []byte) (*models.FormTemplate, error) {
	template := &models.FormTemplate{
		UserID:    userID,
		Title:     title,
		Structure: structure,
	}

	if err := s.db.Create(template).Error; err != nil {
		return nil, err
	}

	return template, nil
}

func (s *Service) GetTemplates(userID uuid.UUID) ([]models.FormTemplate, error) {
	var templates []models.FormTemplate
	if err := s.db.Where("user_id = ?", userID).Find(&templates).Error; err != nil {
		return nil, err
	}
	return templates, nil
}

func (s *Service) GetTemplateByID(id uuid.UUID) (*models.FormTemplate, error) {
	var template models.FormTemplate
	if err := s.db.First(&template, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &template, nil
}

func (s *Service) UpdateTemplate(id uuid.UUID, userID uuid.UUID, title string, structure []byte) (*models.FormTemplate, error) {
	var template models.FormTemplate
	if err := s.db.First(&template, "id = ? AND user_id = ?", id, userID).Error; err != nil {
		return nil, err
	}

	template.Title = title
	template.Structure = structure

	if err := s.db.Save(&template).Error; err != nil {
		return nil, err
	}

	return &template, nil
}

func (s *Service) DeleteTemplate(id uuid.UUID, userID uuid.UUID) error {
	return s.db.Delete(&models.FormTemplate{}, "id = ? AND user_id = ?", id, userID).Error
}
