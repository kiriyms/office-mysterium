from service import service_get_items, service_get_progress, service_save_item, service_save_progress, service_get_level, service_get_secrets, service_delete_progress
import json
from flask import Response

def get_items():
    print("getting items...")
    items = service_get_items()
    json_response = json.dumps(items)
    http_response = Response(response=json_response, status=200, mimetype="application/json")
    return http_response

def get_progress():
    print("getting progress...")
    secrets = service_get_progress()
    json_response = json.dumps(secrets)
    http_response = Response(response=json_response, status=200, mimetype="application/json")
    return http_response

def post_save_item(data):
    print("saving item...")
    success = { "success": service_save_item(data), "data": data }
    json_response = json.dumps(success)
    statusCode = 200
    if not success["success"]:
        status = 507
        
    http_response = Response(response=json_response, status=statusCode, mimetype="application/json")
    return http_response

def post_save_progress(data):
    print("saving progress...")
    success = { "success": service_save_progress(data), "data": data }
    json_response = json.dumps(success)
    statusCode = 200
    if not success["success"]:
        status = 507

    http_response = Response(response=json_response, status=statusCode, mimetype="application/json")
    return http_response

def get_level():
    print("generating level...")
    level = service_get_level()
    json_response = json.dumps(level)
    http_response = Response(response=json_response, status=200, mimetype="application/json")
    return http_response

def get_secrets():
    print("getting secrets...")
    secrets = service_get_secrets()
    json_response = json.dumps(secrets)
    http_response = Response(response=json_response, status=200, mimetype="application/json")
    return http_response

def delete_progress():
    print("deleting progress...")
    success = { "success": service_delete_progress() }
    json_response = json.dumps(success)
    statusCode = 200
    if not success["success"]:
        status = 507

    http_response = Response(response=json_response, status=statusCode, mimetype="application/json")
    return http_response