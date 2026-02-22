#!/usr/bin/env python3
"""
Backend API Testing for Noel Rivera - Agile Business Coach Website
Tests all public and admin endpoints comprehensively
"""

import requests
import sys
from datetime import datetime
import json
import base64

class NoelRiveraAPITester:
    def __init__(self, base_url="https://coaching-hub-103.preview.emergentagent.com"):
        self.base_url = base_url
        self.admin_username = "admin"
        self.admin_password = "noelrivera922"
        self.tests_run = 0
        self.tests_passed = 0
        self.auth_header = None
        self.contact_id = None
        self.service_id = None
        self.testimonial_id = None
        self.blog_post_id = None

    def setup_auth(self):
        """Setup basic auth header for admin endpoints"""
        credentials = f"{self.admin_username}:{self.admin_password}"
        encoded_credentials = base64.b64encode(credentials.encode()).decode()
        self.auth_header = {'Authorization': f'Basic {encoded_credentials}'}

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None, auth_required=False):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        
        if auth_required and self.auth_header:
            test_headers.update(self.auth_header)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Response: {response.text[:200]}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_public_endpoints(self):
        """Test all public API endpoints"""
        print("\n" + "="*60)
        print("TESTING PUBLIC ENDPOINTS")
        print("="*60)

        # Test root endpoint
        self.run_test("API Root", "GET", "", 200)

        # Test settings endpoint
        success, settings_data = self.run_test("Site Settings", "GET", "settings", 200)
        if success:
            assert "site_name" in settings_data
            assert "primary_color" in settings_data

        # Test hero section
        success, hero_data = self.run_test("Hero Section", "GET", "hero", 200)
        if success:
            assert "headline" in hero_data
            assert "description" in hero_data

        # Test about section
        success, about_data = self.run_test("About Section", "GET", "about", 200)
        if success:
            assert "section_title" in about_data
            assert "content" in about_data

        # Test services
        success, services_data = self.run_test("Services List", "GET", "services", 200)
        if success:
            assert isinstance(services_data, list)
            if services_data:
                self.service_id = services_data[0].get('id')

        # Test testimonials
        success, testimonials_data = self.run_test("Testimonials List", "GET", "testimonials", 200)
        if success:
            assert isinstance(testimonials_data, list)
            if testimonials_data:
                self.testimonial_id = testimonials_data[0].get('id')

        # Test blog posts
        success, blog_data = self.run_test("Blog Posts List", "GET", "blog", 200)
        if success:
            assert isinstance(blog_data, list)
            if blog_data:
                self.blog_post_id = blog_data[0].get('id')
                # Test individual blog post
                slug = blog_data[0].get('slug')
                if slug:
                    self.run_test("Individual Blog Post", "GET", f"blog/{slug}", 200)

        # Test contact form submission
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+34 600 000 000",
            "company": "Test Company",
            "message": "This is a test message from automated testing",
            "service_interest": "certificacion"
        }
        success, contact_response = self.run_test("Contact Form Submission", "POST", "contact", 200, contact_data)
        if success:
            self.contact_id = contact_response.get('id')
            assert "name" in contact_response
            assert "email" in contact_response

    def test_admin_auth(self):
        """Test admin authentication"""
        print("\n" + "="*60)
        print("TESTING ADMIN AUTHENTICATION")
        print("="*60)

        self.setup_auth()
        
        # Test auth check endpoint
        self.run_test("Admin Auth Check", "GET", "admin/auth-check", 200, auth_required=True)

        # Test without auth (should fail)
        self.run_test("Admin Without Auth", "GET", "admin/analytics", 401, auth_required=False)

    def test_admin_content_management(self):
        """Test admin content management endpoints"""
        print("\n" + "="*60)
        print("TESTING ADMIN CONTENT MANAGEMENT")
        print("="*60)

        # Test analytics dashboard
        success, analytics_data = self.run_test("Admin Analytics", "GET", "admin/analytics", 200, auth_required=True)
        if success:
            assert "total_contacts" in analytics_data
            assert "total_services" in analytics_data

        # Test admin services CRUD
        self.run_test("Admin Services List", "GET", "admin/services", 200, auth_required=True)
        
        # Create a new service
        new_service = {
            "title": "Test Service",
            "subtitle": "Test Subtitle",
            "description": "This is a test service created by automated testing",
            "icon": "TestIcon",
            "color": "#FF0000",
            "features": ["Feature 1", "Feature 2"],
            "cta_text": "Learn More",
            "cta_link": "#test",
            "order": 99,
            "is_active": True
        }
        success, created_service = self.run_test("Create Service", "POST", "admin/services", 200, new_service, auth_required=True)
        
        if success and 'id' in created_service:
            service_id = created_service['id']
            # Update the service
            updated_service = new_service.copy()
            updated_service['title'] = "Updated Test Service"
            self.run_test("Update Service", "PUT", f"admin/services/{service_id}", 200, updated_service, auth_required=True)
            
            # Delete the service
            self.run_test("Delete Service", "DELETE", f"admin/services/{service_id}", 200, auth_required=True)

        # Test admin testimonials CRUD
        self.run_test("Admin Testimonials List", "GET", "admin/testimonials", 200, auth_required=True)
        
        # Create a new testimonial
        new_testimonial = {
            "name": "Test Client",
            "role": "CEO",
            "company": "Test Corp",
            "content": "This is a test testimonial from automated testing",
            "rating": 5,
            "is_active": True,
            "order": 99
        }
        success, created_testimonial = self.run_test("Create Testimonial", "POST", "admin/testimonials", 200, new_testimonial, auth_required=True)
        
        if success and 'id' in created_testimonial:
            testimonial_id = created_testimonial['id']
            # Delete the testimonial
            self.run_test("Delete Testimonial", "DELETE", f"admin/testimonials/{testimonial_id}", 200, auth_required=True)

        # Test admin blog CRUD
        self.run_test("Admin Blog Posts List", "GET", "admin/blog", 200, auth_required=True)
        
        # Create a new blog post
        new_post = {
            "title": "Test Blog Post",
            "slug": "test-blog-post-automated",
            "excerpt": "This is a test blog post excerpt",
            "content": "This is the full content of the test blog post created by automated testing",
            "cover_image": "https://example.com/test-image.jpg",
            "category": "Testing",
            "tags": ["test", "automation"],
            "author": "Automated Test",
            "is_published": False
        }
        success, created_post = self.run_test("Create Blog Post", "POST", "admin/blog", 200, new_post, auth_required=True)
        
        if success and 'id' in created_post:
            post_id = created_post['id']
            # Delete the blog post
            self.run_test("Delete Blog Post", "DELETE", f"admin/blog/{post_id}", 200, auth_required=True)

        # Test admin contacts management
        success, contacts_data = self.run_test("Admin Contacts List", "GET", "admin/contacts", 200, auth_required=True)
        
        # If we have a contact from earlier test, try to update its status
        if self.contact_id:
            status_data = {"status": "contacted", "notes": "Contacted by automated test"}
            # Note: This endpoint seems to expect form data, not JSON
            # We'll test it but might expect it to fail
            self.run_test("Update Contact Status", "PUT", f"admin/contacts/{self.contact_id}/status", 200, status_data, auth_required=True)

    def test_admin_settings_management(self):
        """Test admin settings and hero management"""
        print("\n" + "="*60)
        print("TESTING ADMIN SETTINGS MANAGEMENT")
        print("="*60)

        # Get current settings first
        success, current_settings = self.run_test("Get Settings for Update", "GET", "settings", 200)
        
        if success:
            # Update settings
            updated_settings = current_settings.copy()
            updated_settings['tagline'] = f"Updated by test at {datetime.now().isoformat()}"
            self.run_test("Update Settings", "PUT", "admin/settings", 200, updated_settings, auth_required=True)

        # Get current hero data
        success, current_hero = self.run_test("Get Hero for Update", "GET", "hero", 200)
        
        if success:
            # Update hero
            updated_hero = current_hero.copy()
            updated_hero['description'] = f"Updated by test at {datetime.now().isoformat()}"
            self.run_test("Update Hero", "PUT", "admin/hero", 200, updated_hero, auth_required=True)

        # Get current about data
        success, current_about = self.run_test("Get About for Update", "GET", "about", 200)
        
        if success:
            # Update about
            updated_about = current_about.copy()
            updated_about['subtitle'] = f"Updated by test at {datetime.now().isoformat()}"
            self.run_test("Update About", "PUT", "admin/about", 200, updated_about, auth_required=True)

def main():
    """Run all tests"""
    print("🚀 Starting Noel Rivera API Tests...")
    print(f"⏰ Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    tester = NoelRiveraAPITester()
    
    try:
        # Run all test suites
        tester.test_public_endpoints()
        tester.test_admin_auth()
        tester.test_admin_content_management()
        tester.test_admin_settings_management()
        
    except Exception as e:
        print(f"\n❌ Test suite failed with error: {str(e)}")
        return 1
    
    # Print results
    print("\n" + "="*60)
    print("FINAL RESULTS")
    print("="*60)
    print(f"📊 Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"✅ Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 ALL TESTS PASSED!")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())