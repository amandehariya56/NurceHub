/**
 * Upload Service
 * Handles file upload operations
 */
import { uploadApi } from './api';

const UPLOAD_ENDPOINTS = {
  UPLOAD: '/uploads',
  DOCUMENT: '/uploads/document',
  IMAGE: '/uploads/image',
};

const uploadService = {
  /**
   * Upload a general file
   * @param {File} file - The file to upload
   * @param {string} type - File type/category
   */
  uploadFile: async (file, type = 'general') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return uploadApi.post(UPLOAD_ENDPOINTS.UPLOAD, formData);
  },

  /**
   * Upload a document (PDF, DOC, etc.)
   * @param {File} file
   * @param {Object} metadata - { label, category }
   */
  uploadDocument: async (file, metadata = {}) => {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('label', metadata.label || '');
    formData.append('category', metadata.category || 'other');
    return uploadApi.post(UPLOAD_ENDPOINTS.DOCUMENT, formData);
  },

  /**
   * Upload an image (profile photo, logo, etc.)
   * @param {File} file
   * @param {string} purpose - 'profile' | 'logo' | 'credential'
   */
  uploadImage: async (file, purpose = 'general') => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('purpose', purpose);
    return uploadApi.post(UPLOAD_ENDPOINTS.IMAGE, formData);
  },

  /**
   * Delete an uploaded file
   * @param {string} fileId
   */
  deleteFile: async (fileId) => {
    return uploadApi.delete(`${UPLOAD_ENDPOINTS.UPLOAD}/${fileId}`);
  },
};

export default uploadService;

