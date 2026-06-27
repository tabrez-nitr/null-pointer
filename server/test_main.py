from fastapi.testclient import TestClient
from main import app 

client = TestClient(app)

# root test case 
def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {
       "message" : " Server is running" 
    }

#authentication test 

def test_login():
    data = {
        "email" : "testclient@test.com",
        "password" : "test_password"
    }
    response = client.post("/api/user/login", json = data)
    assert response.status_code == 200
    assert response.json() == {
        "message" : "user logged in successfully"
    }

# auth test with no user existing 
def test_no_user_login():
    data = {
        "email" : "never@gmail.com",
        "password" : "not possible"
    }
    response = client.post("/api/user/login", json = data)
    assert response.status_code == 401
    assert response.json() == {
        "detail" : "user doesn't exists pls register"
    }
# auth test with wrong password 

def test_wrong_password():
    data = {
        "email" : "testclient@test.com",
        "password" : "wrong_password"
    }
    response = client.post("/api/user/login", json = data)
    assert response.status_code == 401
    assert response.json() == {
        "detail" : "invalid crendentials"
    }


# -------TEST NOTES ROUTES ----------#
def create_notes():
    data = {
        "title": "test_client",
         "note": "this is a test note"
    }
    #create 
    response = client.post("/api/notes/new", json = data)
    assert response.status_code == 201
    assert response.json() == {
        "message" : "notes created successfully"
    }
    note_id = response.json()["note"]["id"]
    #update 
    response = client.put(f"/api/notes/edit/{note_id}",json=data)
    assert response.status_code == 200
    assert response.json() == {
        "message" : "notes updated successfully"
    }
    #delete
    
    response = client.delete(f"/api/notes/delete/{note_id}")
    assert response.status_code == 200
    assert response.json() == {
         "message" : "notes deleted successfully"
    }
    

#----------------TEST URLS ------------------

def test_urls():
    data = {
        "url": "https://www.google.com"
    }
    # create url 
    response = client.post("/api/url/new" , json = data)
    assert response.status_code == 201
    assert response.json()["message"] == "url created successfully"
   
    # get all urls 
    url_id = response.json()["url"]["id"]
    response = client.get("/api/url/all")
    assert response.status_code == 200
    res_message =   response.json()
    assert res_message["message"] == "all urls fetched successfully"
  
    # delete url
    response = client.delete(f"/api/url/delete/{url_id}") 
    assert response.status_code == 200
    assert response.json() == {
       "message" : "delete successful"
    }

