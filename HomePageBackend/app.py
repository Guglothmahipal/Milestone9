from flask import Flask, request, jsonify
from flask_cors import CORS
from supabase import create_client
import random
import os
from dotenv import load_dotenv

# Load .env.local
load_dotenv(".env.local")

app = Flask(__name__)
CORS(app)

# Read from env
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

@app.route("/send-otp", methods=["POST"])
def send_otp():
    data = request.get_json()
    phone = data.get("phone")

    otp = str(random.randint(1000, 9999))

    supabase.table("otp_verifications").insert({
        "phone": phone,
        "otp": otp,
        "status": "pending"
    }).execute()

    print(f"✅ OTP sent to {phone}: {otp}")
    return jsonify({"message": "OTP sent successfully"}), 200
