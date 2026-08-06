from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import shutil
import os

app = FastAPI(title="AI Tailor Studio API Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("uploads", exist_ok=True)

class ProjectSaveSchema(BaseModel):
    user_id: str
    project_name: str
    garment_category: str
    configuration: Dict[str, Any]

# 1. GET /models - Retrieves available 3D GLTF models
@app.get("/models")
def get_3d_models():
    return [
        {"id": "hoodie_01", "name": "Oversized Streetwear Hoodie", "category": "Hoodie", "url": "/assets/models/oversized_hoodie.glb"},
        {"id": "tshirt_01", "name": "Classic Crewneck Tee", "category": "T-Shirt", "url": "/assets/models/tshirt.glb"},
        {"id": "jacket_01", "name": "Heavyweight Denim Jacket", "category": "Jacket", "url": "/assets/models/jacket.glb"},
    ]

# 2. GET /textures - Retrieves high-res fabric materials
@app.get("/textures")
def get_fabric_textures():
    return [
        {"id": "cotton_01", "name": "Heavy French Terry Cotton", "type": "Cotton"},
        {"id": "denim_01", "name": "14oz Washed Denim", "type": "Denim"},
        {"id": "silk_01", "name": "Mulberry Silk Satin", "type": "Silk"},
    ]

# 3. POST /upload - File upload for logos and custom textures
@app.post("/upload")
async def upload_decal_texture(file: UploadFile = File(...)):
    file_path = f"uploads/{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return {"status": "success", "file_url": f"/uploads/{file.filename}"}

# 4. POST /save - Saves the current 3D configuration
@app.post("/save")
def save_project(project: ProjectSaveSchema):
    return {
        "status": "saved",
        "project_id": "proj_9921",
        "message": f"Project '{project.project_name}' saved successfully!"
    }

# 5. GET /projects - Fetches saved user projects
@app.get("/projects")
def get_user_projects(user_id: str = "guest"):
    return [
        {"id": "proj_9921", "name": "Summer Cyber Hoodie", "category": "Hoodie", "updated": "2026-08-06"},
        {"id": "proj_8810", "name": "Slim Fit Denim", "category": "Jeans", "updated": "2026-08-05"}
    ]

# 6. POST /export - Triggers vector CAD & 3D object export
@app.post("/export")
def export_assets(project_id: str, format_type: str):
    supported = ["DXF", "SVG", "GLB", "OBJ", "PDF"]
    if format_type.upper() not in supported:
        raise HTTPException(status_code=400, detail="Unsupported format")
    
    return {
        "status": "ready",
        "export_format": format_type.upper(),
        "download_url": f"/exports/{project_id}_export.{format_type.lower()}"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)