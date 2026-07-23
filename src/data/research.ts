export const research = {
  interests: [
    "Trustworthy multimodal AI",
    "Medical and clinical computer vision",
    "Explainable AI for diagnostics",
    "Retrieval-augmented systems for document interaction",
    "Biometric security and liveness detection",
  ],
  highlights: [
    {
      id: "dermavision",
      title: "DERMAVISION: AI-Based Acne Detection and Severity Grading",
      summary:
        "YOLOv11-based acne detection and severity grading trained on a diversified clinical sample set beyond Acne04.",
      result: "90% accuracy; precision and recall both exceeding 0.88",
      tags: ["Computer Vision", "YOLOv11", "Clinical AI"],
    },
    {
      id: "multimodal-skin",
      title: "Multimodal Deep Learning for Skin Lesion Classification",
      summary:
        "Hybrid model fusing ResNet18 image features with an MLP branch over patient metadata.",
      result: "Weighted average F1 0.77; macro F1 0.75 across six lesion categories",
      tags: ["Multimodal AI", "ResNet18", "Medical AI"],
    },
    {
      id: "anomaly",
      title: "Anomaly Detection in High-Dimensional Streaming Data",
      summary:
        "MDL-based real-time anomaly detection designed for high-dimensional streaming shifts.",
      result: "Precision above 85%; recall close to 82%",
      tags: ["Streaming Data", "Anomaly Detection"],
    },
    {
      id: "liveness",
      title: "Face Liveness Detection Using Vision Transformers",
      summary:
        "ViT-based liveness detection validated against spoofing attacks across multiple conditions.",
      result: "92% accuracy vs CNN baseline of 85%",
      tags: ["ViT", "Biometrics"],
    },
    {
      id: "clip-faiss",
      title: "Image Retrieval Using CLIP and FAISS",
      summary:
        "Multimodal retrieval with CLIP embeddings and FAISS indexing for real-time search.",
      result: "mAP 0.89 on 10k+ images; query latency under 0.5s",
      tags: ["CLIP", "FAISS", "Retrieval"],
    },
  ],
  pdfPath: "/research-activities.pdf",
} as const;
