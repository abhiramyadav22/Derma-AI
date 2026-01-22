from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from utils.preprocess import preprocess_image
import tensorflow as tf
import numpy as np

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# load model once
model = tf.keras.models.load_model("model/model.h5")

labels = ["Acne", "Eczema", "Psoriasis"]

@app.post("/predict")
async def predict(image: UploadFile = File(...)):
    img = preprocess_image(image.file)
    preds = model.predict(img)[0]

    results = [
        {"label": labels[i], "confidence": float(preds[i])}
        for i in range(len(labels))
    ]

    return {"predictions": results}
