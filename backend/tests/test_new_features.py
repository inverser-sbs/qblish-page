"""
Tests for new features:
1. Image upload management (/api/admin/upload, /api/admin/uploads)
2. HTML Widgets module (/api/admin/widgets, /api/widgets)
3. Contact status update fix (PUT /api/admin/contacts/{id}/status with JSON body)
"""
import pytest
import requests
import os
import io

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Admin credentials
ADMIN_USER = "admin"
ADMIN_PASS = "noelrivera922"


@pytest.fixture
def api_client():
    """Shared requests session"""
    session = requests.Session()
    session.headers.update({"Content-Type": "application/json"})
    return session


@pytest.fixture
def admin_auth():
    """Admin authentication tuple"""
    return (ADMIN_USER, ADMIN_PASS)


# ==================== API Health Check ====================

class TestAPIHealth:
    """Basic API health tests"""
    
    def test_api_root(self, api_client):
        """Test API root endpoint"""
        response = api_client.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print(f"API Root: {data['message']}")
    
    def test_admin_auth(self, api_client, admin_auth):
        """Test admin authentication works"""
        response = api_client.get(f"{BASE_URL}/api/admin/auth-check", auth=admin_auth)
        assert response.status_code == 200
        data = response.json()
        assert data["authenticated"] == True
        print("Admin authentication: PASSED")


# ==================== HTML Widgets Tests ====================

class TestHTMLWidgets:
    """Tests for HTML Widgets CRUD functionality"""
    
    created_widget_id = None
    
    def test_get_public_widgets(self, api_client):
        """Test GET /api/widgets - public endpoint"""
        response = api_client.get(f"{BASE_URL}/api/widgets")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"Public widgets count: {len(data)}")
    
    def test_get_public_widgets_by_location(self, api_client):
        """Test GET /api/widgets with location filter"""
        response = api_client.get(f"{BASE_URL}/api/widgets", params={"location": "footer"})
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        # All returned widgets should have footer location
        for widget in data:
            assert widget["location"] == "footer"
        print(f"Footer widgets count: {len(data)}")
    
    def test_admin_get_widgets(self, api_client, admin_auth):
        """Test GET /api/admin/widgets - admin endpoint"""
        response = api_client.get(f"{BASE_URL}/api/admin/widgets", auth=admin_auth)
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"Admin widgets count (all): {len(data)}")
    
    def test_create_widget(self, api_client, admin_auth):
        """Test POST /api/admin/widgets - create widget"""
        widget_data = {
            "name": "TEST_Widget_Pytest",
            "location": "footer",
            "html_content": "<div class='test-widget'>Pytest Test Widget</div>",
            "is_active": True,
            "order": 99
        }
        response = api_client.post(
            f"{BASE_URL}/api/admin/widgets", 
            json=widget_data,
            auth=admin_auth
        )
        assert response.status_code == 200
        data = response.json()
        
        # Verify response data
        assert data["name"] == widget_data["name"]
        assert data["location"] == widget_data["location"]
        assert data["html_content"] == widget_data["html_content"]
        assert data["is_active"] == True
        assert "id" in data
        
        TestHTMLWidgets.created_widget_id = data["id"]
        print(f"Created widget ID: {data['id']}")
    
    def test_update_widget(self, api_client, admin_auth):
        """Test PUT /api/admin/widgets/{id} - update widget"""
        if not TestHTMLWidgets.created_widget_id:
            pytest.skip("No widget to update")
        
        updated_data = {
            "name": "TEST_Widget_Updated",
            "location": "header",
            "html_content": "<div class='test-widget'>Updated Pytest Widget</div>",
            "is_active": False,
            "order": 88
        }
        response = api_client.put(
            f"{BASE_URL}/api/admin/widgets/{TestHTMLWidgets.created_widget_id}",
            json=updated_data,
            auth=admin_auth
        )
        assert response.status_code == 200
        data = response.json()
        
        # Verify update
        assert data["name"] == updated_data["name"]
        assert data["location"] == updated_data["location"]
        assert data["is_active"] == False
        print(f"Updated widget: {data['name']}")
    
    def test_delete_widget(self, api_client, admin_auth):
        """Test DELETE /api/admin/widgets/{id}"""
        if not TestHTMLWidgets.created_widget_id:
            pytest.skip("No widget to delete")
        
        response = api_client.delete(
            f"{BASE_URL}/api/admin/widgets/{TestHTMLWidgets.created_widget_id}",
            auth=admin_auth
        )
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print(f"Deleted widget: {TestHTMLWidgets.created_widget_id}")
        
        # Verify deletion
        get_response = api_client.get(f"{BASE_URL}/api/admin/widgets", auth=admin_auth)
        widgets = get_response.json()
        widget_ids = [w["id"] for w in widgets]
        assert TestHTMLWidgets.created_widget_id not in widget_ids


# ==================== Image Upload Tests ====================

class TestImageUpload:
    """Tests for Image Upload functionality"""
    
    uploaded_filename = None
    
    def test_list_uploads_empty_or_existing(self, api_client, admin_auth):
        """Test GET /api/admin/uploads - list uploaded files"""
        response = api_client.get(f"{BASE_URL}/api/admin/uploads", auth=admin_auth)
        assert response.status_code == 200
        data = response.json()
        assert "files" in data
        assert isinstance(data["files"], list)
        print(f"Current uploads count: {len(data['files'])}")
    
    def test_upload_file(self, api_client, admin_auth):
        """Test POST /api/admin/upload - upload image file"""
        # Create a simple test PNG image (1x1 pixel)
        png_data = bytes([
            0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,  # PNG signature
            0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,  # IHDR chunk header
            0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,  # width, height
            0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53,  # bit depth, color type, etc
            0xDE, 0x00, 0x00, 0x00, 0x0C, 0x49, 0x44, 0x41,  # IDAT chunk header
            0x54, 0x08, 0xD7, 0x63, 0xF8, 0xFF, 0xFF, 0x3F,  # compressed data
            0x00, 0x05, 0xFE, 0x02, 0xFE, 0xDC, 0xCC, 0x59,  
            0xE7, 0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E,  # IEND chunk
            0x44, 0xAE, 0x42, 0x60, 0x82
        ])
        
        files = {'file': ('TEST_image.png', io.BytesIO(png_data), 'image/png')}
        response = requests.post(
            f"{BASE_URL}/api/admin/upload",
            files=files,
            auth=admin_auth
        )
        assert response.status_code == 200
        data = response.json()
        
        # Verify response
        assert data["success"] == True
        assert "filename" in data
        assert "url" in data
        assert "size" in data
        
        TestImageUpload.uploaded_filename = data["filename"]
        print(f"Uploaded file: {data['filename']}, URL: {data['url']}, Size: {data['size']}")
    
    def test_upload_invalid_format(self, api_client, admin_auth):
        """Test POST /api/admin/upload - reject invalid file format"""
        text_content = b"This is not an image file"
        
        files = {'file': ('TEST_invalid.txt', io.BytesIO(text_content), 'text/plain')}
        response = requests.post(
            f"{BASE_URL}/api/admin/upload",
            files=files,
            auth=admin_auth
        )
        assert response.status_code == 400
        data = response.json()
        assert "detail" in data
        print(f"Invalid format rejected: {data['detail']}")
    
    def test_list_uploads_after_upload(self, api_client, admin_auth):
        """Test GET /api/admin/uploads - verify uploaded file appears"""
        if not TestImageUpload.uploaded_filename:
            pytest.skip("No file uploaded")
        
        response = api_client.get(f"{BASE_URL}/api/admin/uploads", auth=admin_auth)
        assert response.status_code == 200
        data = response.json()
        
        filenames = [f["filename"] for f in data["files"]]
        assert TestImageUpload.uploaded_filename in filenames
        print(f"Verified uploaded file in list")
    
    def test_delete_upload(self, api_client, admin_auth):
        """Test DELETE /api/admin/uploads/{filename}"""
        if not TestImageUpload.uploaded_filename:
            pytest.skip("No file to delete")
        
        response = api_client.delete(
            f"{BASE_URL}/api/admin/uploads/{TestImageUpload.uploaded_filename}",
            auth=admin_auth
        )
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print(f"Deleted uploaded file: {TestImageUpload.uploaded_filename}")
        
        # Verify deletion
        get_response = api_client.get(f"{BASE_URL}/api/admin/uploads", auth=admin_auth)
        files = get_response.json()["files"]
        filenames = [f["filename"] for f in files]
        assert TestImageUpload.uploaded_filename not in filenames
    
    def test_delete_nonexistent_file(self, api_client, admin_auth):
        """Test DELETE /api/admin/uploads/{filename} - 404 for non-existent"""
        response = api_client.delete(
            f"{BASE_URL}/api/admin/uploads/nonexistent_file_xyz.png",
            auth=admin_auth
        )
        assert response.status_code == 404
        print("Non-existent file deletion returns 404: PASSED")


# ==================== Contact Status Update Tests ====================

class TestContactStatusUpdate:
    """Tests for Contact Status Update using JSON body (bug fix)"""
    
    test_contact_id = None
    
    def test_create_contact_for_status_test(self, api_client):
        """Create a test contact for status update testing"""
        contact_data = {
            "name": "TEST_Contact_StatusTest",
            "email": "test_status@pytest.com",
            "phone": "+1234567890",
            "company": "Pytest Inc",
            "message": "Testing status update functionality",
            "service_interest": "Certificación Neurocoaching"
        }
        response = api_client.post(f"{BASE_URL}/api/contact", json=contact_data)
        assert response.status_code == 200
        data = response.json()
        
        assert "id" in data
        TestContactStatusUpdate.test_contact_id = data["id"]
        assert data["status"] == "new"
        print(f"Created test contact ID: {data['id']}, Status: {data['status']}")
    
    def test_update_contact_status_with_body(self, api_client, admin_auth):
        """Test PUT /api/admin/contacts/{id}/status with JSON body (bug fix verification)"""
        if not TestContactStatusUpdate.test_contact_id:
            pytest.skip("No contact to update")
        
        # Update status using JSON body (this was the bug fix)
        status_update = {
            "status": "contacted",
            "notes": "Updated via pytest test"
        }
        response = api_client.put(
            f"{BASE_URL}/api/admin/contacts/{TestContactStatusUpdate.test_contact_id}/status",
            json=status_update,
            auth=admin_auth
        )
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print(f"Status update response: {data}")
        
        # Verify status was updated
        contacts_response = api_client.get(f"{BASE_URL}/api/admin/contacts", auth=admin_auth)
        contacts = contacts_response.json()
        test_contact = next((c for c in contacts if c["id"] == TestContactStatusUpdate.test_contact_id), None)
        assert test_contact is not None
        assert test_contact["status"] == "contacted"
        assert test_contact["notes"] == "Updated via pytest test"
        print(f"Verified status: {test_contact['status']}, Notes: {test_contact['notes']}")
    
    def test_update_contact_status_to_converted(self, api_client, admin_auth):
        """Test update contact status to converted"""
        if not TestContactStatusUpdate.test_contact_id:
            pytest.skip("No contact to update")
        
        status_update = {
            "status": "converted",
            "notes": "Customer converted via pytest"
        }
        response = api_client.put(
            f"{BASE_URL}/api/admin/contacts/{TestContactStatusUpdate.test_contact_id}/status",
            json=status_update,
            auth=admin_auth
        )
        assert response.status_code == 200
        print("Status update to 'converted': PASSED")
    
    def test_update_contact_invalid_status(self, api_client, admin_auth):
        """Test update contact with invalid status value"""
        if not TestContactStatusUpdate.test_contact_id:
            pytest.skip("No contact to update")
        
        status_update = {
            "status": "invalid_status",
            "notes": "This should fail"
        }
        response = api_client.put(
            f"{BASE_URL}/api/admin/contacts/{TestContactStatusUpdate.test_contact_id}/status",
            json=status_update,
            auth=admin_auth
        )
        assert response.status_code == 400
        print("Invalid status rejected: PASSED")
    
    def test_cleanup_test_contact(self, api_client, admin_auth):
        """Cleanup: Delete test contact"""
        if not TestContactStatusUpdate.test_contact_id:
            pytest.skip("No contact to cleanup")
        
        response = api_client.delete(
            f"{BASE_URL}/api/admin/contacts/{TestContactStatusUpdate.test_contact_id}",
            auth=admin_auth
        )
        assert response.status_code == 200
        print(f"Cleaned up test contact: {TestContactStatusUpdate.test_contact_id}")


# ==================== Authorization Tests ====================

class TestAuthorization:
    """Test that admin endpoints require authentication"""
    
    def test_widgets_admin_requires_auth(self, api_client):
        """Test that /api/admin/widgets requires authentication"""
        response = api_client.get(f"{BASE_URL}/api/admin/widgets")
        assert response.status_code == 401
        print("Admin widgets endpoint requires auth: PASSED")
    
    def test_uploads_admin_requires_auth(self, api_client):
        """Test that /api/admin/uploads requires authentication"""
        response = api_client.get(f"{BASE_URL}/api/admin/uploads")
        assert response.status_code == 401
        print("Admin uploads endpoint requires auth: PASSED")
    
    def test_invalid_credentials_rejected(self, api_client):
        """Test that invalid credentials are rejected"""
        response = api_client.get(
            f"{BASE_URL}/api/admin/widgets",
            auth=("wrong_user", "wrong_pass")
        )
        assert response.status_code == 401
        print("Invalid credentials rejected: PASSED")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
