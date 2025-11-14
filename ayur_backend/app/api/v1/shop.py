from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.models.shop import Product
from app.schemas.shop import ProductCreate, ProductResponse

router = APIRouter(prefix="/shop", tags=["Shop"])

@router.post("/products", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    new_product = Product(name=product.name, description=product.description, price=product.price)
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product

@router.get("/products", response_model=list[ProductResponse])
def read_products(db: Session = Depends(get_db)):
    return db.query(Product).all()
