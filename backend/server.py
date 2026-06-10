from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Roshan Dum Biryani API")
api_router = APIRouter(prefix="/api")


# ----------------------------- Models -----------------------------
class OrderCreate(BaseModel):
    customer_name: str = Field(..., min_length=2, max_length=80)
    phone: str = Field(..., min_length=7, max_length=20)
    plates: int = Field(..., ge=5, le=500)
    delivery_date: str  # ISO date string (yyyy-mm-dd)
    delivery_time: str  # HH:MM
    address: str = Field(..., min_length=5, max_length=400)
    item: str = Field(default="Hyderabad Chicken Dum Biryani")
    notes: Optional[str] = Field(default="", max_length=600)


class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    customer_name: str
    phone: str
    plates: int
    delivery_date: str
    delivery_time: str
    address: str
    item: str
    notes: str = ""
    status: Literal["new", "contacted", "confirmed", "completed", "cancelled"] = "new"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class OrderStatusUpdate(BaseModel):
    status: Literal["new", "contacted", "confirmed", "completed", "cancelled"]


class MenuItem(BaseModel):
    id: str
    name_en: str
    name_te: str
    description: str
    price_per_plate: int
    min_plates: int
    image: str
    tags: List[str] = []


# ----------------------------- Static menu -----------------------------
MENU: List[MenuItem] = [
    MenuItem(
        id="chicken-dum-biryani",
        name_en="Hyderabadi Chicken Dum Biryani",
        name_te="హైదరాబాద్ చికెన్ దమ్ బిర్యానీ",
        description="Long-grain basmati slow-cooked on dum with premium chicken, saffron, ghee, fried onions and a secret blend of 21 spices. Served with raita and salan.",
        price_per_plate=220,
        min_plates=5,
        image="https://images.unsplash.com/photo-1630851840633-f96999247032?crop=entropy&cs=srgb&fm=jpg&q=85",
        tags=["signature", "spicy", "chef-special"],
    ),
    MenuItem(
        id="mutton-dum-biryani",
        name_en="Hyderabadi Mutton Dum Biryani",
        name_te="హైదరాబాద్ మటన్ దమ్ బిర్యానీ",
        description="Tender mutton marinated overnight, layered with fragrant basmati and slow-dum-cooked over coal for that authentic Hyderabadi aroma.",
        price_per_plate=320,
        min_plates=5,
        image="https://images.unsplash.com/photo-1633881614907-8587c9b93c2f?crop=entropy&cs=srgb&fm=jpg&q=85",
        tags=["premium", "weekend-special"],
    ),
    MenuItem(
        id="veg-dum-biryani",
        name_en="Veg Dum Biryani",
        name_te="వెజ్ దమ్ బిర్యానీ",
        description="A royal vegetarian biryani with garden vegetables, paneer cubes, cashews and aromatic ghee-rice — pure satisfaction in every bite.",
        price_per_plate=180,
        min_plates=5,
        image="https://images.unsplash.com/photo-1630851840633-f96999247032?crop=entropy&cs=srgb&fm=jpg&q=85",
        tags=["veg-friendly"],
    ),
]


# ----------------------------- Routes -----------------------------
@api_router.get("/")
async def root():
    return {"message": "Roshan Dum Biryani API", "status": "ok"}


@api_router.get("/menu", response_model=List[MenuItem])
async def get_menu():
    return MENU


@api_router.post("/orders", response_model=Order)
async def create_order(payload: OrderCreate):
    order = Order(**payload.model_dump())
    await db.orders.insert_one(order.model_dump())
    return order


@api_router.get("/orders", response_model=List[Order])
async def list_orders():
    docs = await db.orders.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [Order(**d) for d in docs]


@api_router.patch("/orders/{order_id}", response_model=Order)
async def update_order_status(order_id: str, payload: OrderStatusUpdate):
    res = await db.orders.find_one_and_update(
        {"id": order_id},
        {"$set": {"status": payload.status}},
        return_document=True,
        projection={"_id": 0},
    )
    if not res:
        raise HTTPException(status_code=404, detail="Order not found")
    return Order(**res)


@api_router.get("/stats")
async def get_stats():
    total = await db.orders.count_documents({})
    new = await db.orders.count_documents({"status": "new"})
    completed = await db.orders.count_documents({"status": "completed"})
    # plates aggregate
    pipeline = [{"$group": {"_id": None, "plates": {"$sum": "$plates"}}}]
    agg = await db.orders.aggregate(pipeline).to_list(1)
    plates = agg[0]["plates"] if agg else 0
    return {"total_orders": total, "new_orders": new, "completed_orders": completed, "total_plates": plates}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
