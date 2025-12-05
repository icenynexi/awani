#!/bin/bash
# Apply CORS configuration to Firebase Storage bucket for awani

BUCKET_NAME="awani-e8e87.firebasestorage.app"
CORS_FILE="./cors.json"

echo "Applying CORS configuration to $BUCKET_NAME..."
echo "CORS file: $CORS_FILE"

# Check if gsutil is installed
if ! command -v gsutil &> /dev/null; then
    echo "ERROR: gsutil is not installed."
    echo "Install Google Cloud SDK: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Apply CORS configuration
gsutil cors set "$CORS_FILE" "gs://$BUCKET_NAME"

if [ $? -eq 0 ]; then
    echo "✅ CORS configuration applied successfully!"
    echo ""
    echo "Verifying CORS configuration..."
    gsutil cors get "gs://$BUCKET_NAME"
else
    echo "❌ Failed to apply CORS configuration"
    exit 1
fi
