import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productApi } from "../api/axiosinstance";
import type { Product } from "../types/Product";
import "./ProductDetail.css";

const ProductDetail: React.FC = () => {
    const { num } = useParams<{ num: string }>();
    const navigate = useNavigate();
 const [product, setProduct] = useState<Product | null>(null);

 useEffect(() => {
  if (num) {
    productApi.getDetail(Number(num))
      .then((res) => setProduct(res.data))
      .catch(console.error);
  }
}, [num]);

const handleUpdate = async () => {
    if(!product) return;

    if(!product.name.trim()) {
return alert("상품명이 비어있습니다.");
    }
    await productApi.update(Number(num), product);
    alert("수정 완료");
    navigate("/");
};

const handleDelete = async () => {
    if(!window.confirm("정말로 삭제하시겠습니까?")) return;
    await productApi.delete(Number(num));
    alert("삭제 완료");
    navigate("/");
};

if (!product) return <div className="detail-page">Loading...</div>;

return (
    <div  className="detail-page">
<div className="detail-card">
    <h2>상품 상세 정보</h2>

    <div className="form-group">
        <label>상품명</label>
        <input
            className="input-field"
            value={product.name}
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
        />
        </div>

    <div className="form-group">
        <label>가격</label>
        <input
            type="number"
            className="input-field"
            value={product.price}
            onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })}
        />
        </div>

    <div className="form-group">
        <label>수량</label>
        <input
            type="number"
            className="input-field"
            value={product.amount ?? 0}
            onChange={(e) => setProduct({ ...product, amount: Number(e.target.value) })}
        />
        </div>

    <div className="btn-area">
        <button className="btn-write" onClick={handleUpdate}>수정 완료</button>
        <button className="btn-delete" onClick={handleDelete}>삭제하기</button>
        <button className="btn-cancel" onClick={() => navigate("/")}>목록으로</button>
        </div>
    </div>
    </div>
)
}

export default ProductDetail;
